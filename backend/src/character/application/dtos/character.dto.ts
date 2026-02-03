import { Choices, DiceGroup } from 'src/character/domain/character';
import Spell from '~dtos/constants/spells/spell';
import {
  Character,
  PreferenceOptions,
  ClassLevel,
  HealthPoints,
  Proficiencies,
  CharacterBackground,
  Characteristics,
  CharacterNotes,
  CharacterSpecie,
} from '~dtos/dto/character-dto';
import { AbilityScores } from '../../../../../dtos/src/dto/character-dto';
import { Size } from '~dtos/enums/size';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { Inventory } from '~dtos/dto/inventory';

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
    public darkvision: number,
    public conditionAdvantage: Condition[],
    public conditionImmunity: Condition[],
    public damageResistance: DamageType[],
    public damageImmunity: DamageType[],
    public diceGroups: DiceGroup[],
    public inventory: Inventory,
    public abilityGenerationMethod?: AbilityGenerationMethod,
    public species?: CharacterSpecie,
    public speed?: number,
    public size?: Size,
  ) {}
}
