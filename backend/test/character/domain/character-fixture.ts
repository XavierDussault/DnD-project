import { Character } from 'src/character/domain/character';

export function createCharacter(character: Partial<Character>): Character {
  return {
    id: 'character-id',
    accountId: 'account-id',
    xp: 0,
    classes: [],
    background: undefined,
    characteristics: undefined,
    notes: undefined,
    preferences: undefined,
    healthPoints: undefined,
    choices: undefined,
    proficiencies: undefined,
    spells: [],
    spellbook: [],
    abilityScores: undefined,
    darkvision: 0,
    conditionAdvantage: [],
    damageResistance: [],
    ...character,
  };
}
