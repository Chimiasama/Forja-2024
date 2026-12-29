import { Character, SkillKey } from '../types/dnd2024';

export interface SpeciesMechanicalEffects {
  resistances: string[];
  extraAcBonuses: { value: number; label: string }[];
  extraNaturalAcFormulas: { base: number; label: string }[];
  extraSkills: { skill: SkillKey; source: string }[];
  extraTools: { tool: string; source: string }[];
  extraLanguages: string[];
  extraArmorTraining: string[];
  extraWeaponProficiencies: string[];
  bonusSpeedFeet: number;
  bonusDarkvisionFeet: number;
}

/**
 * Calcula todos os efeitos mecânicos automáticos derivados da espécie e linhagem
 * do personagem (PHB 2024, EFA, VGTM, MTOF e D&DU).
 */
export function getSpeciesMechanicalEffects(character: Character): SpeciesMechanicalEffects {
  const effects: SpeciesMechanicalEffects = {
    resistances: [],
    extraAcBonuses: [],
    extraNaturalAcFormulas: [],
    extraSkills: [],
    extraTools: [],
    extraLanguages: [],
    extraArmorTraining: [],
    extraWeaponProficiencies: [],
    bonusSpeedFeet: 0,
    bonusDarkvisionFeet: 0,
  };

  const addRes = (dmg: string) => {
    if (dmg && !effects.resistances.includes(dmg)) {
      effects.resistances.push(dmg);
    }
  };
  const addLang = (lang: string) => {
    if (lang && !effects.extraLanguages.includes(lang)) {
      effects.extraLanguages.push(lang);
    }
  };

  const sp = character.speciesId;
  const lin = character.lineageId ?? '';

  switch (sp) {
    // ── PHB 2024 ──────────────────────────────────────────────────────────────
    case 'aasimar':
      addRes('Necrótico');
      addRes('Radiante');
      break;

    case 'anao':
      addRes('Venenoso');
      if (lin === 'dndu-anao-brasas') addRes('Ígneo');
      if (lin === 'dndu-anao-tundra') addRes('Gélido');
      if (lin === 'dndu-anao-pedra') {
        effects.extraNaturalAcFormulas.push({ base: 13, label: 'Anão de Pedra' });
      }
      break;

    case 'draconato':
      if (lin === 'drac-azul' || lin === 'drac-bronze') addRes('Elétrico');
      else if (lin === 'drac-branco' || lin === 'drac-prata') addRes('Gélido');
      else if (lin === 'drac-cobre' || lin === 'drac-negro') addRes('Ácido');
      else if (lin === 'drac-latao' || lin === 'drac-ouro' || lin === 'drac-vermelho') addRes('Ígneo');
      else if (lin === 'drac-verde') addRes('Venenoso');
      break;

    case 'elfo':
      if (lin === 'dndu-elfo-luminoso') addRes('Radiante');
      if (lin === 'dndu-elfo-dedal') {
        effects.extraSkills.push({ skill: 'stealth', source: 'Elfo de Dedal (D&DU)' });
      }
      break;

    case 'tiferino':
      if (lin === 'tiferino-abissal') addRes('Venenoso');
      else if (lin === 'tiferino-ctonico') addRes('Necrótico');
      else if (lin === 'tiferino-infernal') addRes('Ígneo');
      break;

    // ── Eberron: Forge of the Artificer (EFA) ─────────────────────────────────
    case 'efa-kalashtar':
      addRes('Psíquico');
      break;

    case 'efa-forjado-belico':
      addRes('Venenoso');
      effects.extraAcBonuses.push({ value: 1, label: 'Proteção Integrada (Forjado Bélico)' });
      break;

    case 'efa-transmorfo': {
      const shifted = Boolean(character.activeToggles?.['transmorfo-transformacao']);
      if (shifted && lin === 'efa-tra-pele-fera') {
        effects.extraAcBonuses.push({ value: 1, label: 'Pele de Fera (Transformação)' });
      }
      if (shifted && lin === 'efa-tra-passo-veloz') {
        effects.bonusSpeedFeet += 10;
      }
      break;
    }

    // ── Legado (VGTM / MTOF) ──────────────────────────────────────────────────
    case 'vgtm-firbolg':
      addLang('Élfico');
      addLang('Gigante');
      break;

    case 'vgtm-kenku':
      addLang('Aurano');
      break;

    case 'vgtm-povo-lagarto':
      effects.extraNaturalAcFormulas.push({ base: 13, label: 'Armadura Natural (Povo-Lagarto)' });
      addLang('Dracônico');
      break;

    case 'vgtm-tabaxi':
      effects.extraSkills.push(
        { skill: 'perception', source: 'Tabaxi (VGTM)' },
        { skill: 'stealth', source: 'Tabaxi (VGTM)' }
      );
      break;

    case 'vgtm-tritao':
      addRes('Gélido');
      addLang('Primordial');
      break;

    case 'vgtm-bugbear':
      effects.extraSkills.push({ skill: 'stealth', source: 'Bugbear (VGTM)' });
      addLang('Goblin');
      break;

    case 'vgtm-goblin':
      addLang('Goblin');
      break;

    case 'vgtm-hobgoblin':
      effects.extraArmorTraining.push('Leves');
      addLang('Goblin');
      break;

    case 'vgtm-kobold':
      addLang('Dracônico');
      break;

    case 'mtof-gith':
      addLang('Gith');
      if (lin === 'mtof-githyanki') {
        effects.extraArmorTraining.push('Leves', 'Médias');
        effects.extraWeaponProficiencies.push('Espada Curta', 'Espada Longa', 'Espada Grande');
      }
      break;

    // ── Homebrew (D&DU — Elementos e Além) ────────────────────────────────────
    case 'dndu-corvian':
      effects.extraSkills.push({ skill: 'history', source: 'Corvian (D&DU)' });
      break;

    case 'dndu-crystalkin':
      addRes('Venenoso');
      effects.extraNaturalAcFormulas.push({ base: 12, label: 'Corpo Cristalino (Crystalkin)' });
      if (lin === 'dndu-shardmind') addRes('Psíquico');
      if (lin === 'dndu-glassheart') {
        addRes('Radiante');
        effects.extraSkills.push({ skill: 'insight', source: 'Glassheart (D&DU)' });
      }
      break;

    case 'dndu-deepling':
      addRes('Psíquico');
      break;

    case 'dndu-fairy':
      addLang('Élfico');
      if (lin === 'dndu-sprite') {
        effects.extraWeaponProficiencies.push('Espada Curta', 'Arco Curto');
        effects.extraTools.push({ tool: 'Kit de Venenos', source: 'Sprite (D&DU)' });
      } else if (lin === 'dndu-scamp') {
        effects.extraSkills.push({ skill: 'deception', source: 'Scamp (D&DU)' });
      }
      break;

    case 'dndu-genasi':
      addLang('Primordial');
      if (lin === 'dndu-genasi-cinzas') {
        addRes('Ígneo');
        addRes('Necrótico');
      } else if (lin === 'dndu-genasi-gelo') {
        addRes('Gélido');
      } else if (lin === 'dndu-genasi-lodo') {
        addRes('Ácido');
        addRes('Venenoso');
      } else if (lin === 'dndu-genasi-tempestade') {
        addRes('Elétrico');
        addRes('Trovejante');
      }
      break;

    default:
      break;
  }

  return effects;
}
