import { CharacterDto } from 'src/character/application/dtos/character.dto';
import { Character } from 'src/character/domain/character';

export function createCharacterDtoFixture(
  character: Character,
  override?: Partial<CharacterDto>,
): CharacterDto {
  return {
    id: character.id,
    name: character.name,
    characterSheetId: character.characterSheetId,
    maxLevel: 1,
    proficiencyBonus: 2,
    background: { ...character.background },
    characteristics: { ...character.characteristics },
    additionalFeats: character.additionalFeats,
    appearance: character.appearance,
    notes: { ...character.notes },
    preferences: { ...character.preferences },
    healthPoints: { ...character.healthPoints },
    choices: { ...character.choices },
    proficiencies: { ...character.proficiencies },
    abilityScores: { ...character.abilityScores },
    hitDice: [],
    hitDiceUsed: character.hitDiceUsed,
    classes: character.classes,
    conditionAdvantage: character.conditionAdvantage,
    damageResistance: character.damageResistance,
    sight: character.sight,
    spellbook: character.spellbook,
    spells: character.spells,
    species: character.species,
    size: character.size,
    speed: character.speed,
    xp: character.xp,
    conditionImmunity: [],
    damageImmunity: [],
    diceGroups: character.diceGroups,
    inventoryId: character.inventoryId,
    actionUsages: character.actionUsages,
    spellSlotUsages: character.spellSlotUsages,
    ...override,
  };
}
