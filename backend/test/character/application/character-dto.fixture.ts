import { CharacterDto } from 'src/character/application/dtos/character.dto';
import { Character } from 'src/character/domain/character';

export function createCharacterDtoFixture(
  character: Character,
  override?: Partial<CharacterDto>,
): CharacterDto {
  return {
    id: character.id,
    name: character.name,
    level: 1,
    background: { ...character.background },
    characteristics: {},
    notes: {},
    preferences: { ...character.preferences },
    healthPoints: { ...character.healthPoints },
    choices: { ...character.choices },
    proficiencies: { ...character.proficiencies },
    abilityScores: { ...character.abilityScores },
    hitDice: [],
    classes: character.classes,
    conditionAdvantage: character.conditionAdvantage,
    damageResistance: character.damageResistance,
    darkvision: character.darkvision,
    spellbook: character.spellbook,
    spells: character.spells,
    xp: character.xp,
    ...(override ?? {}),
  };
}
