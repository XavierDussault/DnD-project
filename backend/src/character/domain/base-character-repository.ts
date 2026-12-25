import {
  AbilityScores,
  Character,
  CharacterBackground,
  CharacterSpecie,
  Choices,
  ClassLevel,
  DiceGroup,
  HeathPoints,
  PreferencesOptions,
} from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { CharacterNotFoundException } from 'src/character/domain/exceptions/character-not-found-exception';
import { TOOLS_2014 } from '~dtos/constants/equipment/tool';
import { SKILLS } from '~dtos/constants/skills';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import {
  Characteristics,
  CharacterNotes,
  ResourceUsage,
  SpellSlotUsage,
  HitDiceUsage,
} from '~dtos/dto/character-dto';
import { Ability } from '~dtos/enums/ability';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { ArmorType } from '~dtos/enums/armor-type';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { ClassName } from '~dtos/enums/class-name';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { FeatName } from '~dtos/enums/feat-name';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import {
  WeaponCategory,
  WeaponGroupName,
} from '~dtos/enums/equipment/weapon-classification';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { LanguageName } from '~dtos/enums/languages/language-name';
import { ALL_LANGUAGES } from '~dtos/enums/languages/languages';
import { Size } from '~dtos/enums/size';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { Sights } from '~dtos/types/sights.type';
import { Speeds } from '~dtos/types/speeds.type';
import Spell from '~dtos/types/spell.type';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

type DBSpell = {
  name: SpellName;
  edition: 2014 | 2024;
  className: ClassName;
};
export type CharacterBaseData = {
  name: string;
  preferences: PreferencesOptions;
  classes: ClassLevel[];
  background: CharacterBackground;
  characteristics: Characteristics;
  appearance?: string;
  notes: CharacterNotes;
  species: CharacterSpecie;
  maxLevel: number;
  proficiencyBonus: number;
  xp: number;
  healthPoints: HeathPoints;
  choices: Choices;
  additionalFeats: FeatName[];
  proficiencies: {
    tools: ToolName[];
    skills: SkillName[];
    languages: LanguageName[];
    armor: ArmorType[];
    weapons: (WeaponCategory | WeaponGroupName)[];
    savingThrows: Ability[];
  };
  spells: DBSpell[];
  spellbook: DBSpell[];
  abilityGenerationMethod: AbilityGenerationMethod;
  abilityScores: AbilityScores;
  speed: Speeds;
  size: Size;
  conditionAdvantage: Condition[];
  conditionImmunity: Condition[];
  damageResistance: DamageType[];
  damageImmunity: DamageType[];
  diceGroups: DiceGroup[];
  actionUsages: ResourceUsage[];
  spellSlotUsages: SpellSlotUsage[];
  hitDiceUsed: HitDiceUsage[];
  sight: Sights;
  inventoryId: string;
  characterSheetId: string;
};

export abstract class BaseCharacterRepository<TDbModel>
  implements CharacterRepository
{
  abstract saveToDb(
    character: Character,
    baseData: CharacterBaseData,
  ): Promise<TDbModel>;
  abstract findManyFromDbByAccountId(accountId: string): Promise<TDbModel[]>;
  abstract findOneFromDbById(id: string): Promise<TDbModel>;
  abstract deleteFromDbById(id: string): Promise<void>;

  async save(character: Character): Promise<Character> {
    const baseData: CharacterBaseData = this.mapCharacterToDbData(character);
    const saved = await this.saveToDb(character, baseData);
    return this.mapToCharacter(saved);
  }

  async findByAccountId(accountId: string): Promise<Character[]> {
    const results = await this.findManyFromDbByAccountId(accountId);
    return results.map((res) => this.mapToCharacter(res));
  }

  async findById(id: string): Promise<Character> {
    const result = await this.findOneFromDbById(id);
    if (!result) {
      throw new CharacterNotFoundException();
    }
    return this.mapToCharacter(result);
  }

  async deleteById(id: string): Promise<void> {
    await this.deleteFromDbById(id);
  }

  private mapToCharacter(character): Character {
    return {
      ...character,
      hitDiceUsed: character.hitDiceUsed ?? [],
      additionalFeats: (character.additionalFeats ?? []).filter(
        (feat): feat is FeatName =>
          Object.values(FeatName).includes(feat as FeatName),
      ),
      choices: {
        classSelection: character.choices?.classSelection ?? [],
        background: character.choices?.background ?? [],
        species: character.choices?.species ?? [],
        abilityScores: character.choices?.abilityScores ?? [],
        equipment: character.choices?.equipment ?? [],
      },
      classes: character.classes.map((classLevel) => ({
        name: ClassName[classLevel.name.toUpperCase()],
        level: classLevel.level,
        edition: classLevel.edition,
      })),
      size: Object.values(Size).find((name) => name === character.size) ?? null,
      species: character.species
        ? {
            name: Object.values(SpeciesName).find(
              (name) => name === character.species?.name,
            ),
            edition: character.species.edition,
          }
        : null,
      preferences: {
        advancementType: Object.values(AdvancementType).find(
          (type) => type === character.preferences.advancementType,
        ),
        hitPointType: Object.values(HitPointsManagement).find(
          (type) => type === character.preferences.hitPointType,
        ),
        encumbranceType: Object.values(EncumbraceType).find(
          (type) => type === character.preferences.encumbranceType,
        ),
        coinWeight: character.preferences.coinWeight,
      },
      proficiencies: {
        armor: character.proficiencies.armor.map((proficiency) =>
          Object.values(ArmorType).find((type) => type === proficiency),
        ),
        weapons: character.proficiencies.weapons.map((proficiency) => {
          const formattedProficiency = proficiency
            .toUpperCase()
            .replace(' ', '_');

          return (
            WeaponGroupName[formattedProficiency] ||
            WeaponCategory[formattedProficiency]
          );
        }),
        tools: this.mapTools(character.proficiencies.tools),
        savingThrows: character.proficiencies.savingThrows.map(
          (proficiency) => Ability[proficiency.toUpperCase()],
        ),
        skills: this.mapSkills(character.proficiencies.skills),
        languages: this.mapLanguages(character.proficiencies.languages),
      },
      abilityGenerationMethod:
        Object.values(AbilityGenerationMethod).find(
          (method) => method === character.abilityGenerationMethod,
        ) ?? null,
      spells: character.spells.map((spell) => this.mapSpellToModel(spell)),
      spellbook: character.spellbook.map((spell) =>
        this.mapSpellToModel(spell),
      ),
      background: {
        feature: character.background.feature as BackgroundName,
        characteristics: character.background.characteristics as BackgroundName,
      },
      characteristics: character.characteristics,
      notes: character.notes,
      conditionAdvantage: character.conditionAdvantage.map((advantage) =>
        Object.values(Condition).find((condition) => condition === advantage),
      ),
      conditionImmunity: character.conditionImmunity.map((advantage) =>
        Object.values(Condition).find((condition) => condition === advantage),
      ),
      damageResistance: character.damageResistance.map((resistance) =>
        Object.values(DamageType).find((damage) => damage === resistance),
      ),
      damageImmunity: character.damageImmunity.map((resistance) =>
        Object.values(DamageType).find((damage) => damage === resistance),
      ),
    };
  }

  private mapSpellToModel(spell) {
    return {
      spell: findReferenceSpell(spell.name, spell.edition),
      className: spell?.className,
    };
  }

  private mapTools(tools: string[]) {
    return tools.map((tool) => TOOLS_2014.find((t) => t?.name === tool));
  }

  private mapSkills(skills: string[]) {
    return skills.map((s) => SKILLS.find((skill) => skill?.name === s));
  }

  private mapLanguages(languages: string[]) {
    return languages.map((language) =>
      ALL_LANGUAGES.find((lang) => lang?.name === language),
    );
  }

  private mapProficienciesToDB(character: Character) {
    return {
      ...character.proficiencies,
      tools: character.proficiencies.tools
        .map((tool) => tool?.name)
        .filter((name) =>
          Object.values(ToolName).includes(name as ToolName),
        ) as ToolName[],
      skills: character.proficiencies.skills.map((skill) => skill?.name),
      languages: character.proficiencies.languages.map((l) => l?.name),
    };
  }

  private mapSpellModelToDatabaseObject(
    spell: Spell,
    className: ClassName,
  ): DBSpell {
    return {
      name: spell?.name,
      edition: spell?.edition,
      className,
    };
  }

  private mapCharacterToDbData(character: Character): CharacterBaseData {
    return {
      name: character.name,
      preferences: character.preferences,
      classes: character.classes,
      background: character.background,
      characteristics: character.characteristics,
      appearance: character.appearance,
      notes: character.notes,
      species: character.species,
      maxLevel: character.maxLevel,
      proficiencyBonus: character.proficiencyBonus,
      xp: character.xp,
      healthPoints: character.healthPoints,
      choices: character.choices,
      additionalFeats: character.additionalFeats,
      proficiencies: this.mapProficienciesToDB(character),
      spells: character.spells.map(({ spell, className }) =>
        this.mapSpellModelToDatabaseObject(spell, className),
      ),
      spellbook: character.spellbook.map(({ spell, className }) =>
        this.mapSpellModelToDatabaseObject(spell, className),
      ),
      abilityGenerationMethod: character.abilityGenerationMethod,
      abilityScores: character.abilityScores,
      speed: character.speed,
      size: character.size,
      conditionAdvantage: character.conditionAdvantage,
      conditionImmunity: character.conditionImmunity,
      damageResistance: character.damageResistance,
      damageImmunity: character.damageImmunity,
      diceGroups: character.diceGroups,
      actionUsages: character.actionUsages,
      spellSlotUsages: character.spellSlotUsages,
      hitDiceUsed: character.hitDiceUsed,
      sight: character.sight,
      inventoryId: character.inventoryId,
      characterSheetId: character.characterSheetId,
    };
  }
}
