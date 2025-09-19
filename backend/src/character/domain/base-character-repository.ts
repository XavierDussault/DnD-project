import { Character } from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { CharacterNotFoundException } from 'src/character/domain/exceptions/character-not-found-exception';
import { ALL_SPELLS } from '~dtos/constants/spells/spell';
import { SKILLS } from '~dtos/constants/skills';
import { ALL_TOOLS } from '~dtos/enums/tools/tool';
import { ALL_LANGUAGES } from '~dtos/enums/languages/languages';
import { ClassName } from '~dtos/enums/class-name';
import { Size } from '~dtos/enums/size';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { ArmorType } from '~dtos/enums/armor-type';
import {
  WeaponCategory,
  WeaponGroup,
} from '~dtos/enums/weapons/weapon-classification';
import { Condition } from '~dtos/enums/conditions';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { DamageType } from '~dtos/enums/damage-type';
import { Ability } from '~dtos/enums/ability';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';

export abstract class BaseCharacterRepository<TDbModel>
  implements CharacterRepository
{
  abstract saveToDb(character: Character): Promise<TDbModel>;
  abstract findManyFromDbByAccountId(accountId: string): Promise<TDbModel[]>;
  abstract findOneFromDbById(id: string): Promise<TDbModel>;
  abstract deleteFromDbById(id: string): Promise<void>;

  async save(character: Character): Promise<Character> {
    const saved = await this.saveToDb(character);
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
    return this.deleteFromDbById(id);
  }

  protected mapToCharacter(character): Character {
    return {
      ...character,
      classes: character.classes.map((classLevel) => ({
        name: ClassName[classLevel.name.toUpperCase()],
        level: classLevel.level,
        edition: classLevel.edition,
      })),
      size: Object.values(Size).find(
        (name) => name === character.species?.name,
      ),
      species: character.species
        ? {
            name: Object.values(SpeciesName).find(
              (name) => name === character.species?.name,
            ),
            edition: character.species.edition,
          }
        : undefined,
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
            WeaponGroup[formattedProficiency] ||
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
      abilityGenerationMethod: Object.values(AbilityGenerationMethod).find(
        (method) => method === character.abilityGenerationMethod,
      ),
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

  protected mapSpellToModel(spell) {
    return ALL_SPELLS.find(
      (referenceSpell) =>
        referenceSpell.name === spell.name &&
        referenceSpell.edition === spell.edition,
    );
  }

  protected mapTools(tools: string[]) {
    return tools.map((tool) => ALL_TOOLS.find((t) => t.name === tool));
  }

  protected mapSkills(skills: string[]) {
    return skills.map((s) => SKILLS.find((skill) => skill.name === s));
  }

  protected mapLanguages(languages: string[]) {
    return languages.map((l) => ALL_LANGUAGES.find((lang) => lang.name === l));
  }
}
