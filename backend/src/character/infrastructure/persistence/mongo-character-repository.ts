import { Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { Character as CharacterModel, Spell as SpellDao } from '@prisma/client';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { PrismaService } from 'src/prisma/prisma.service';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { ClassName } from '~dtos/enums/class-name';
import { CharacterNotFoundException } from 'src/character/domain/exceptions/character-not-found-exception';
import { ArmorType } from '~dtos/enums/armor-type';
import {
  WeaponCategory,
  WeaponGroup,
} from '~dtos/enums/weapons/weapon-classification';
import { ALL_TOOLS } from '~dtos/enums/tools/tool';
import { Ability } from '~dtos/enums/ability';
import { SKILLS } from '~dtos/constants/skills';
import { ALL_LANGUAGES } from '~dtos/enums/languages/languages';
import Spell, { ALL_SPELLS } from '~dtos/constants/spells/spell';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { Size } from '~dtos/enums/size';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';

@Injectable()
export class MongoCharacterRepository implements CharacterRepository {
  constructor(private readonly prisma: PrismaService) {}
  async save(character: Character) {
    try {
      const savedValue = await this.prisma.character.upsert({
        where: { id: character.id },
        update: {
          name: character.name,
          preferences: character.preferences,
          classes: character.classes,
          background: character.background,
          characteristics: character.characteristics,
          notes: character.notes,
          species: character.species,
          maxLevel: character.maxLevel,
          proficiencyBonus: character.proficiencyBonus,
          xp: character.xp,
          healthPoints: character.healthPoints,
          choices: character.choices,
          proficiencies: {
            ...character.proficiencies,
            tools: character.proficiencies.tools.map((tool) => tool.name),
            skills: character.proficiencies.skills.map((skill) => skill.name),
            languages: character.proficiencies.languages.map(
              (language) => language.name,
            ),
          },
          spells: character.spells.map((spell) => ({
            name: spell.name,
            edition: spell.edition,
          })),
          spellbook: character.spellbook.map((spell) => ({
            name: spell.name,
            edition: spell.edition,
          })),
          abilityScores: character.abilityScores,
          darkvision: character.darkvision,
          speed: character.speed,
          size: character.size,
          conditionAdvantage: character.conditionAdvantage,
          conditionImmunity: character.conditionImmunity,
          damageResistance: character.damageResistance,
          damageImmunity: character.damageImmunity,
        },
        create: {
          id: character.id,
          name: character.name,
          maxLevel: character.maxLevel,
          proficiencyBonus: character.proficiencyBonus,
          xp: character.xp,
          classes: character.classes,
          background: character.background,
          characteristics: character.characteristics,
          notes: character.notes,
          species: character.species,
          accountId: character.accountId,
          preferences: character.preferences,
          healthPoints: character.healthPoints,
          choices: character.choices,
          proficiencies: {
            ...character.proficiencies,
            tools: character.proficiencies.tools.map((tool) => tool.name),
            skills: character.proficiencies.skills.map((skill) => skill.name),
            languages: character.proficiencies.languages.map(
              (language) => language.name,
            ),
          },
          spells: character.spells.map((spell) => ({
            name: spell.name,
            edition: spell.edition,
          })),
          spellbook: character.spellbook.map((spell) =>
            this.mapSpellModelToDatabaseObject(spell),
          ),
          abilityScores: character.abilityScores,
          darkvision: 0,
          speed: character.speed,
          size: character.size,
          conditionAdvantage: character.conditionAdvantage,
          conditionImmunity: character.conditionImmunity,
          damageResistance: character.damageResistance,
          damageImmunity: character.damageImmunity,
        },
      });
      return this.mapToCharacter(savedValue);
    } catch (cause) {
      throw Error('Failed to save character in database', {
        cause,
      });
    }
  }

  async findByAccountId(accountId: string): Promise<Character[]> {
    const characters = await this.prisma.character.findMany({
      where: { accountId },
    });

    return characters.map((character) => this.mapToCharacter(character));
  }

  async findById(characterId: string): Promise<Character> {
    const character = await this.prisma.character.findUnique({
      where: { id: characterId },
    });

    if (character === null) {
      throw new CharacterNotFoundException();
    }

    return this.mapToCharacter(character);
  }

  async deleteById(characterId: string): Promise<void> {
    await this.prisma.character.delete({ where: { id: characterId } });
  }

  private mapSpellToModel(spell: SpellDao) {
    return ALL_SPELLS.find(
      (referenceSpell) =>
        referenceSpell.name === spell.name &&
        referenceSpell.edition === spell.edition,
    );
  }

  private mapSpellModelToDatabaseObject(spell: Spell) {
    return {
      name: spell.name,
      edition: spell.edition,
    };
  }

  private mapTools(tools: string[]) {
    return tools.map((proficiency) =>
      ALL_TOOLS.find((tool) => tool.name === proficiency),
    );
  }

  private mapSkills(skills: string[]) {
    return skills.map((proficiency) =>
      SKILLS.find((skill) => skill.name === proficiency),
    );
  }

  private mapLanguages(languages: string[]) {
    return languages.map((proficiency) =>
      ALL_LANGUAGES.find((language) => language.name === proficiency),
    );
  }

  private mapToCharacter(character: CharacterModel): Character {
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
}
