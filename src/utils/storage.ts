import { Character } from '../types/dnd2024';
import { blobToBase64, getForjaNative, parseBridgeResult } from './nativeBridge';
import { normalizeCharacter } from '../rules/calculator';
import { AccessibilitySettings } from './accessibility';

export const CURRENT_SCHEMA_VERSION = 3;

export interface AppBackupSettings {
  theme?: 'system' | 'light' | 'dark';
  palette?: string;
  activeCharacterId?: string;
  accessibility?: AccessibilitySettings;
  compendiumSources?: string[];
}

export interface SingleCharacterBackup {
  app: 'forja2024';
  kind: 'character';
  schemaVersion: number;
  exportedAt: string;
  character: Character;
}

export interface RosterBackup {
  app: 'forja2024';
  kind: 'roster';
  schemaVersion: number;
  exportedAt: string;
  characters: Character[];
  settings?: AppBackupSettings;
}

export type BackupPayload = SingleCharacterBackup | RosterBackup;

const REQUIRED_ABILITY_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'] as const;

function hasValidBaseAbilities(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const abilities = value as Record<string, unknown>;
  return REQUIRED_ABILITY_KEYS.every((key) => {
    const rawVal = abilities[key];
    const num = Number(rawVal);
    return rawVal !== undefined && rawVal !== null && Number.isFinite(num) && num >= 1 && num <= 30;
  });
}

/** Migra um registro de personagem de qualquer versão antiga do schema para o formato atual. */
export function migrateCharacter(raw: unknown, sourceVersion = 1): Character | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.classId !== 'string' || !obj.classId.trim()) return null;
  if (!hasValidBaseAbilities(obj.baseAbilities)) return null;

  const migrated: Record<string, unknown> = { ...obj };

  // Garante nível válido entre 1 e 20
  const rawLevel = typeof migrated.level === 'number' && Number.isFinite(migrated.level)
    ? Math.floor(migrated.level)
    : 1;
  migrated.level = Math.max(1, Math.min(20, rawLevel));

  // Migração v1 -> v2: garante campos de multiclasse, Magia de Pacto separada e Concentração
  if (sourceVersion < 2) {
    if (!migrated.usedPactSpellSlots || typeof migrated.usedPactSpellSlots !== 'object') {
      migrated.usedPactSpellSlots = {};
    }
    if (!migrated.activeToggles || typeof migrated.activeToggles !== 'object') {
      migrated.activeToggles = {};
    }
  }

  return normalizeCharacter(migrated as unknown as Character);
}

/** Cria o envelope JSON versionado para exportar uma ficha individual. */
export function buildCharacterBackup(character: Character): SingleCharacterBackup {
  return {
    app: 'forja2024',
    kind: 'character',
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    character,
  };
}

/** Cria o envelope JSON versionado para backup completo do roster e preferências do app. */
export function buildRosterBackup(
  characters: Character[],
  settings?: AppBackupSettings
): RosterBackup {
  return {
    app: 'forja2024',
    kind: 'roster',
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    characters,
    ...(settings ? { settings } : {}),
  };
}

export interface ParsedImportResult {
  kind: 'character' | 'roster';
  schemaVersion: number;
  exportedAt?: string;
  characters: Character[];
  settings?: AppBackupSettings;
}

export type BackupValidationResult =
  | { ok: true; result: ParsedImportResult }
  | { ok: false; error: string };

/**
 * Valida, interpreta e migra qualquer JSON aceito pelo Forja 2024,
 * retornando uma mensagem clara quando o arquivo está inválido ou corrompido.
 */
export function validateAndParseBackup(rawJson: unknown): BackupValidationResult {
  if (!rawJson || typeof rawJson !== 'object') {
    return {
      ok: false,
      error: 'O arquivo não contém um objeto ou lista JSON válida do Forja 2024.',
    };
  }

  // Array legado de personagens
  if (Array.isArray(rawJson)) {
    if (rawJson.length === 0) {
      return { ok: false, error: 'A lista de personagens no JSON está vazia.' };
    }
    const chars = rawJson
      .map((item) => migrateCharacter(item, 1))
      .filter((c): c is Character => Boolean(c));
    if (chars.length === 0) {
      return {
        ok: false,
        error: 'Nenhum personagem válido encontrado (verifique classe e atributos FOR/DES/CON/INT/SAB/CAR).',
      };
    }
    return { ok: true, result: { kind: 'roster', schemaVersion: 1, characters: chars } };
  }

  const obj = rawJson as Record<string, unknown>;
  const version =
    typeof obj.schemaVersion === 'number' && Number.isFinite(obj.schemaVersion)
      ? obj.schemaVersion
      : 1;
  const exportedAt = typeof obj.exportedAt === 'string' ? obj.exportedAt : undefined;

  if (obj.app !== undefined && obj.app !== 'forja2024') {
    return {
      ok: false,
      error: 'Este arquivo JSON pertence a outro aplicativo e não é um backup do Forja 2024.',
    };
  }

  if (version > CURRENT_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Versão do backup (v${version}) é mais recente que a suportada por este app (v${CURRENT_SCHEMA_VERSION}).`,
    };
  }

  // Backup completo versionado
  if (obj.kind === 'roster') {
    if (!Array.isArray(obj.characters) || obj.characters.length === 0) {
      return { ok: false, error: 'O backup completo não contém nenhuma ficha válida.' };
    }
    const chars = obj.characters
      .map((item) => migrateCharacter(item, version))
      .filter((c): c is Character => Boolean(c));
    if (chars.length === 0) {
      return {
        ok: false,
        error: 'As fichas do backup estão corrompidas ou incompletas (classe ou atributos ausentes).',
      };
    }
    const settings =
      obj.settings && typeof obj.settings === 'object'
        ? (obj.settings as AppBackupSettings)
        : undefined;
    return {
      ok: true,
      result: { kind: 'roster', schemaVersion: version, exportedAt, characters: chars, settings },
    };
  }

  // Ficha única versionada
  if (obj.kind === 'character') {
    const single = migrateCharacter(obj.character, version);
    if (!single) {
      return {
        ok: false,
        error: 'A ficha individual no JSON está incompleta ou corrompida.',
      };
    }
    return {
      ok: true,
      result: { kind: 'character', schemaVersion: version, exportedAt, characters: [single] },
    };
  }

  // Ficha única legada (v1 sem envelope)
  const legacy = migrateCharacter(obj, version);
  if (legacy) {
    return {
      ok: true,
      result: { kind: 'character', schemaVersion: version, exportedAt, characters: [legacy] },
    };
  }

  return {
    ok: false,
    error: 'Formato não reconhecido. Selecione um JSON exportado pelo Forja 2024.',
  };
}

/**
 * Interpreta e migra qualquer JSON aceito pelo Forja 2024 (retorna null se inválido).
 */
export function parseAndMigrateBackup(rawJson: unknown): ParsedImportResult | null {
  const res = validateAndParseBackup(rawJson);
  return res.ok ? res.result : null;
}

export function slugifyFilename(name: string, fallback = 'personagem'): string {
  return (
    name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || fallback
  );
}

/**
 * Baixa um Blob de forma resiliente para navegadores desktop, mobile e APK Android (Capacitor).
 * No APK com `window.ForjaNative`, grava direto na pasta Downloads via MediaStore sem precisar de permissão.
 */
export async function saveFileOffline(
  blob: Blob,
  filename: string,
  options?: { preferShare?: boolean }
): Promise<'saved-native' | 'download' | 'share' | 'opened'> {
  const native = getForjaNative();
  if (native && typeof native.saveFile === 'function' && !options?.preferShare) {
    const base64 = await blobToBase64(blob);
    const res = parseBridgeResult(
      native.saveFile(base64, filename, blob.type || 'application/octet-stream')
    );
    if (res.ok) {
      return 'saved-native';
    }
    throw new Error(res.value);
  }

  if (native && typeof native.shareFile === 'function' && options?.preferShare) {
    const base64 = await blobToBase64(blob);
    const res = parseBridgeResult(
      native.shareFile(base64, filename, blob.type || 'application/octet-stream')
    );
    if (res.ok) {
      return 'share';
    }
    throw new Error(res.value);
  }

  const isCapacitor =
    typeof window !== 'undefined' &&
    Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.());

  if (
    (isCapacitor || options?.preferShare) &&
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    typeof navigator.share === 'function'
  ) {
    try {
      const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: filename });
        return 'share';
      }
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        return 'share';
      }
      // segue para fallback de download
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 120000);
  return 'download';
}

export async function downloadJsonBackup(
  payload: BackupPayload,
  filename: string
): Promise<'saved-native' | 'download' | 'share' | 'opened'> {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  return saveFileOffline(blob, filename);
}
