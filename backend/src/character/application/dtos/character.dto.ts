import { Choices, DiceGroup } from 'src/character/domain/character';
import {
  Character,
  CharacterBackground,
  Characteristics,
  CharacterNotes,
  CharacterSpecie,
  ClassLevel,
  HealthPoints,
  PreferenceOptions,
  Proficiencies,
} from '~dtos/dto/character-dto';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { Size } from '~dtos/enums/size';
import { Sights } from '~dtos/types/sights.type';
import { Speeds } from '~dtos/types/speeds.type';
import Spell from '~dtos/types/spell.type';
import { AbilityScores } from '../../../../../dtos/src/dto/character-dto';

export class CharacterDto implements Character {
  constructor(
    public id: string,
    public name: string,
    public xp: number,
    public maxLevel: number,
    public proficiencyBonus: number,
    public classes: ClassLevel[],
    public background: CharacterBackground,
    public characteristics: Characteristics,
    public notes: CharacterNotes,
    public preferences: PreferenceOptions,
    public healthPoints: HealthPoints,
    public hitDice: string[],
    public choices: Choices,
    public proficiencies: Proficiencies,
    public spells: Spell[],
    public spellbook: Spell[],
    public abilityScores: AbilityScores,
    public sight: Sights,
    public conditionAdvantage: Condition[],
    public conditionImmunity: Condition[],
    public damageResistance: DamageType[],
    public damageImmunity: DamageType[],
    public speed: Speeds,
    public diceGroups: DiceGroup[],
    public inventoryId: string,
    public characterSheetId: string,
    public abilityGenerationMethod?: AbilityGenerationMethod,
    public species?: CharacterSpecie,
    public size?: Size,
  ) {}
}
