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
    notes: { ...character.notes },
    preferences: { ...character.preferences },
    healthPoints: { ...character.healthPoints },
    choices: { ...character.choices },
    proficiencies: { ...character.proficiencies },
    abilityScores: { ...character.abilityScores },
    hitDice: [],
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
    diceGroups: [
      {
        id: 'diceGroup0',
        rolls: [...Array.from({ length: 6 })].map(() => ({
          dice: [],
        })),
      },
    ],
    inventoryId: character.inventoryId,
    ...override,
  };
}
