import { Choices, DiceGroup } from 'src/character/domain/character';
import {
  Character,
  CharacterBackground,
  Characteristics,
  CharacterNotes,
  CharacterSpecie,
  ClassLevel,
  HealthPoints,
  HitDiceUsage,
  PreferenceOptions,
  Proficiencies,
  ResourceUsage,
  SpellSlotUsage,
} from '~dtos/dto/character-dto';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { ClassName } from '~dtos/enums/class-name';
import { FeatName } from '~dtos/enums/feat-name';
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
    public hitDiceUsed: HitDiceUsage[],
    public choices: Choices,
    public proficiencies: Proficiencies,
    public spells: { spell: Spell; className: ClassName }[],
    public spellbook: { spell: Spell; className: ClassName }[],
    public abilityScores: AbilityScores,
    public sight: Sights,
    public conditionAdvantage: Condition[],
    public conditionImmunity: Condition[],
    public damageResistance: DamageType[],
    public damageImmunity: DamageType[],
    public speed: Speeds,
    public diceGroups: DiceGroup[],
    public actionUsages: ResourceUsage[],
    public spellSlotUsages: SpellSlotUsage[],
    public inventoryId: string,
    public characterSheetId: string,
    public additionalFeats: FeatName[],
    public abilityGenerationMethod?: AbilityGenerationMethod,
    public species?: CharacterSpecie,
    public size?: Size,
    public appearance?: string,
  ) {}
}
