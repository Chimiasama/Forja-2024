import { Character } from '../types/dnd2024';
import { CURRENT_SCHEMA_VERSION, migrateCharacter } from './storage';

const DB_NAME = 'forja2024_db';
const DB_VERSION = 1;
const STORE_CHARACTERS = 'characters';
const STORE_META = 'meta';

export const LEGACY_STORAGE_KEY = 'forja2024_characters_v1';
const LEGACY_BACKUP_KEY = 'forja2024_last_backup_at';
const LEGACY_ACTIVE_KEY = 'forja2024_active_id';

export interface StoredRosterState {
  characters: Character[];
  activeCharacterId: string;
  lastBackupAt: string | null;
  migratedFromLocalStorage: boolean;
  storageEngine: 'indexeddb' | 'localstorage';
}

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_CHARACTERS)) {
        db.createObjectStore(STORE_CHARACTERS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Falha ao abrir IndexedDB'));
  });
}

function idbGetAllCharacters(db: IDBDatabase): Promise<unknown[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CHARACTERS, 'readonly');
    const store = tx.objectStore(STORE_CHARACTERS);
    const req = store.getAll();
    req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
    req.onerror = () => reject(req.error ?? new Error('Falha ao ler personagens do IndexedDB'));
  });
}

function idbReplaceAllCharacters(db: IDBDatabase, characters: Character[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CHARACTERS, 'readwrite');
    const store = tx.objectStore(STORE_CHARACTERS);
    store.clear();
    for (const ch of characters) {
      store.put(ch);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Falha ao gravar personagens no IndexedDB'));
  });
}

function idbGetMeta<T = unknown>(db: IDBDatabase, key: string): Promise<T | null> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_META, 'readonly');
    const store = tx.objectStore(STORE_META);
    const req = store.get(key);
    req.onsuccess = () => {
      const row = req.result as { key: string; value: T } | undefined;
      resolve(row ? row.value : null);
    };
    req.onerror = () => reject(req.error ?? new Error('Falha ao ler metadados do IndexedDB'));
  });
}

function idbSetMeta(db: IDBDatabase, key: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_META, 'readwrite');
    const store = tx.objectStore(STORE_META);
    store.put({ key, value });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Falha ao salvar metadados no IndexedDB'));
  });
}

function readLegacyLocalStorageCharacters(): Character[] {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => migrateCharacter(item, 1))
      .filter((c): c is Character => Boolean(c));
  } catch {
    return [];
  }
}

/**
 * Carrega o elenco salvo do IndexedDB.
 * Se o IndexedDB ainda estiver vazio e houver personagens no localStorage legado,
 * migra automaticamente sem apagar os dados originais.
 */
export async function loadRosterFromStorage(
  fallbackSeed: () => Character[]
): Promise<StoredRosterState> {
  if (hasIndexedDb()) {
    try {
      const db = await openDatabase();
      const rawChars = await idbGetAllCharacters(db);
      const savedSchema = (await idbGetMeta<number>(db, 'schemaVersion')) ?? CURRENT_SCHEMA_VERSION;
      const savedActiveId = await idbGetMeta<string>(db, 'activeCharacterId');
      const savedLastBackup = await idbGetMeta<string>(db, 'lastBackupAt');

      if (rawChars.length > 0) {
        const migrated = rawChars
          .map((item) => migrateCharacter(item, savedSchema))
          .filter((c): c is Character => Boolean(c))
          .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));

        if (migrated.length > 0) {
          db.close();
          return {
            characters: migrated,
            activeCharacterId:
              migrated.some((c) => c.id === savedActiveId) && savedActiveId
                ? savedActiveId
                : migrated[0].id,
            lastBackupAt: savedLastBackup,
            migratedFromLocalStorage: false,
            storageEngine: 'indexeddb',
          };
        }
      }

      // IndexedDB vazio: tenta migrar do localStorage legado sem perder nada
      const legacyChars = readLegacyLocalStorageCharacters();
      if (legacyChars.length > 0) {
        await idbReplaceAllCharacters(db, legacyChars);
        await idbSetMeta(db, 'schemaVersion', CURRENT_SCHEMA_VERSION);
        await idbSetMeta(db, 'migratedFromLocalStorageAt', new Date().toISOString());
        await idbSetMeta(db, 'activeCharacterId', legacyChars[0].id);
        let backupFromLs: string | null = null;
        try {
          backupFromLs = localStorage.getItem(LEGACY_BACKUP_KEY);
          if (backupFromLs) await idbSetMeta(db, 'lastBackupAt', backupFromLs);
        } catch {
          // ignore
        }
        db.close();
        return {
          characters: legacyChars,
          activeCharacterId: legacyChars[0].id,
          lastBackupAt: backupFromLs,
          migratedFromLocalStorage: true,
          storageEngine: 'indexeddb',
        };
      }

      // Primeira abertura: cria personagens iniciais no IndexedDB
      const seeded = fallbackSeed();
      await idbReplaceAllCharacters(db, seeded);
      await idbSetMeta(db, 'schemaVersion', CURRENT_SCHEMA_VERSION);
      if (seeded[0]) {
        await idbSetMeta(db, 'activeCharacterId', seeded[0].id);
      }
      db.close();
      return {
        characters: seeded,
        activeCharacterId: seeded[0]?.id ?? '',
        lastBackupAt: null,
        migratedFromLocalStorage: false,
        storageEngine: 'indexeddb',
      };
    } catch {
      // Cai para fallback em localStorage se o IndexedDB falhar
    }
  }

  const legacy = readLegacyLocalStorageCharacters();
  const characters = legacy.length > 0 ? legacy : fallbackSeed();
  let lastBackupAt: string | null = null;
  let activeCharacterId = characters[0]?.id ?? '';
  try {
    lastBackupAt = localStorage.getItem(LEGACY_BACKUP_KEY);
    const savedActive = localStorage.getItem(LEGACY_ACTIVE_KEY);
    if (savedActive && characters.some((c) => c.id === savedActive)) {
      activeCharacterId = savedActive;
    }
  } catch {
    // ignore
  }
  return {
    characters,
    activeCharacterId,
    lastBackupAt,
    migratedFromLocalStorage: false,
    storageEngine: 'localstorage',
  };
}

export async function saveCharactersToStorage(characters: Character[]): Promise<void> {
  // Espelha no localStorage apenas como salvaguarda caso IndexedDB não esteja disponível
  if (hasIndexedDb()) {
    try {
      const db = await openDatabase();
      await idbReplaceAllCharacters(db, characters);
      await idbSetMeta(db, 'schemaVersion', CURRENT_SCHEMA_VERSION);
      db.close();
      return;
    } catch {
      // fallback abaixo
    }
  }
  try {
    localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(characters));
  } catch {
    // ignore
  }
}

export async function saveActiveCharacterId(id: string): Promise<void> {
  if (hasIndexedDb()) {
    try {
      const db = await openDatabase();
      await idbSetMeta(db, 'activeCharacterId', id);
      db.close();
      return;
    } catch {
      // fallback abaixo
    }
  }
  try {
    localStorage.setItem(LEGACY_ACTIVE_KEY, id);
  } catch {
    // ignore
  }
}

export async function saveLastBackupTimestamp(isoDate: string): Promise<void> {
  if (hasIndexedDb()) {
    try {
      const db = await openDatabase();
      await idbSetMeta(db, 'lastBackupAt', isoDate);
      db.close();
    } catch {
      // segue para fallback
    }
  }
  try {
    localStorage.setItem(LEGACY_BACKUP_KEY, isoDate);
  } catch {
    // ignore
  }
}
