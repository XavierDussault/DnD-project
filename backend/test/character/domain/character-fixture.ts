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
    characterSheetId: 'character-sheet-id',
    name: 'Character Name',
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
    choices: {
      background: [],
      classSelection: [],
      species: [],
      abilityScores: [],
      equipment: [],
    },
    additionalFeats: [],
    appearance: '',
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
      Charisma: { bonus: 0 },
      Constitution: { bonus: 0 },
      Dexterity: { bonus: 0 },
      Intelligence: { bonus: 0 },
      Strength: { bonus: 0 },
      Wisdom: { bonus: 0 },
    },
    sight: {
      Darkvision: 60,
      Blindsight: 0,
      Tremorsense: 0,
      Truesight: 0,
    },
    conditionAdvantage: [],
    damageResistance: [],
    conditionImmunity: [],
    damageImmunity: [],
    diceGroups: [
      {
        id: 'diceGroup0',
        rolls: [...Array.from({ length: 6 })].map(() => ({
          dice: [],
        })),
      },
    ],
    inventoryId: 'inventory-id',
    speed: { Burrowing: 0, Climbing: 0, Flying: 0, Swimming: 0, Walking: 30 },
    actionUsages: [],
    spellSlotUsages: [],
    hitDiceUsed: [],
    ...character,
  };
}
