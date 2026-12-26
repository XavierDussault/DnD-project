import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { Choice } from 'src/character/domain/character';
import { DECEPTION, PERSUASION } from '~dtos/constants/skills';
import { HUNTER } from '~dtos/constants/subClasses/Ranger/hunter';
import { PATH_OF_THE_TOTEM_WARRIOR } from '~dtos/constants/subClasses/Barbarian/path-of-the-totem-warrior';
import { Ability } from '~dtos/enums/ability';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ClassName } from '~dtos/enums/class-name';
import { Condition } from '~dtos/enums/conditions';
import { DefensiveTacticsName } from '~dtos/enums/defensive-tactics';
import { EldritchInvocationName } from '~dtos/enums/eldritch-invocation/eldritch-invocation-name';
import { SkillName } from '~dtos/enums/skill-name';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { TotemAnimal } from '~dtos/enums/totem-animals';
import {
  applyChosenOptionEffects,
  getAbilityMaxScore,
} from '~dtos/utils/optionEffectsUtils';
import { createCharacterFixture } from '../domain/character-fixture';

const createCharacterWithChoice = (
  className: ClassName,
  level: number,
  choice?: Pick<Choice, 'id' | 'value'>,
) => {
  const { choices, proficiencies } = createCharacterFixture();

  return createCharacterFixture({
    classes: [{ name: className, level, edition: 2014 }],
    proficiencies: { ...proficiencies, skills: [DECEPTION] },
    choices: {
      ...choices,
      classSelection: choice ? [{ ...choice, level }] : [],
    },
  });
};

describe('optionEffectsUtils', () => {
  describe('applyChosenOptionEffects', () => {
    const defensiveTactics = HUNTER.features.find(
      ({ name }) => name === SubClassFeatureName.DEFENSIVE_TACTICS,
    );
    const aspectOfTheBeast = PATH_OF_THE_TOTEM_WARRIOR.features.find(
      ({ name }) => name === SubClassFeatureName.ASPECT_OF_THE_BEAST,
    );

    it('should grant an advantage against being frightened with Steel Will', () => {
      const character = createCharacterWithChoice(ClassName.RANGER, 7, {
        id: `hunterFeats.Ranger.${SubClassFeatureName.DEFENSIVE_TACTICS}.lv7.0.0`,
        value: DefensiveTacticsName.STEEL_WILL,
      });

      const { conditionAdvantage } = applyChosenOptionEffects(
        defensiveTactics,
        character,
      );

      expect(conditionAdvantage).toEqual([
        expect.objectContaining({ name: Condition.FRIGHTENED }),
      ]);
    });

    it('should leave the feature unchanged when the chosen option has no effect', () => {
      const character = createCharacterWithChoice(ClassName.RANGER, 7);

      expect(applyChosenOptionEffects(defensiveTactics, character)).toBe(
        defensiveTactics,
      );
    });

    it('should double the carrying capacity with the Bear aspect', () => {
      const character = createCharacterWithChoice(ClassName.BARBARIAN, 6, {
        id: `totemAnimal.Barbarian.${SubClassFeatureName.ASPECT_OF_THE_BEAST}.lv6.0.0`,
        value: TotemAnimal.BEAR,
      });

      const { carryingCapacityMultiplier, skillAdvantage } =
        applyChosenOptionEffects(aspectOfTheBeast, character);

      expect(carryingCapacityMultiplier).toBe(2);
      expect(skillAdvantage).toEqual([
        expect.objectContaining({ name: SkillName.ATHLETICS }),
      ]);
    });

    it('should ignore the animal chosen for another totem feature', () => {
      const character = createCharacterWithChoice(ClassName.BARBARIAN, 6, {
        id: `totemAnimal.Barbarian.${SubClassFeatureName.TOTEM_SPIRIT}.lv3.0.0`,
        value: TotemAnimal.BEAR,
      });

      expect(applyChosenOptionEffects(aspectOfTheBeast, character)).toBe(
        aspectOfTheBeast,
      );
    });
  });

  describe('getAbilityMaxScore', () => {
    it.each([
      { level: 20, ability: Ability.STRENGTH, expected: 24 },
      { level: 20, ability: Ability.CONSTITUTION, expected: 24 },
      { level: 20, ability: Ability.DEXTERITY, expected: 20 },
      { level: 19, ability: Ability.STRENGTH, expected: 20 },
    ])(
      'should return $expected for $ability at barbarian level $level',
      ({ level, ability, expected }) => {
        const character = createCharacterWithChoice(ClassName.BARBARIAN, level);

        expect(getAbilityMaxScore(character, ability)).toBe(expected);
      },
    );
  });

  describe('getProficiencies', () => {
    const invocationId = `eldritchInvocation.Warlock.${ClassFeatureName.ELDRITCH_INVOCATIONS}.lv2.0.0`;

    it.each([
      {
        invocation: EldritchInvocationName.BEGUILING_INFLUENCE,
        expected: [DECEPTION, PERSUASION],
      },
      {
        invocation: EldritchInvocationName.DEVILS_SIGHT,
        expected: [DECEPTION],
      },
    ])(
      'should return the skills granted by $invocation',
      ({ invocation, expected }) => {
        const character = createCharacterWithChoice(ClassName.WARLOCK, 2, {
          id: invocationId,
          value: invocation,
        });

        const { skills } = new CharacterStatsService().getProficiencies(
          character,
        );

        expect(skills).toEqual(expected);
        expect(character.proficiencies.skills).toEqual([DECEPTION]);
      },
    );
  });
});
