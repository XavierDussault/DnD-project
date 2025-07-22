import { Character } from 'src/character/domain/character';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';

export function createCharacterFixture(
  character?: Partial<Character>,
): Character {
  return {
    id: 'character-id',
    accountId: 'account-id',
    xp: 0,
    maxLevel: 1,
    proficiencyBonus: 2,
    classes: [],
    background: { characteristics: null, feature: null },
    characteristics: {},
    notes: {},
    preferences: {
      advancementType: AdvancementType.XP,
      coinWeight: false,
      encumbranceType: EncumbraceType.USE,
      hitPointType: HitPointsManagement.FIXED,
    },
    healthPoints: { rolledHp: 0, hpModifier: 0, overrideHp: 0 },
    choices: { background: [], classSelection: [], species: [] },
    proficiencies: {
      armor: [],
      languages: [],
      savingThrows: [],
      skills: [],
      tools: [],
      weapons: [],
    },
    spells: [],
    spellbook: [],
    abilityScores: {
      Charisma: 10,
      Constitution: 10,
      Dexterity: 10,
      Intelligence: 10,
      Strength: 10,
      Wisdom: 10,
    },
    darkvision: 0,
    conditionAdvantage: [],
    damageResistance: [],
    ...character,
  };
}
