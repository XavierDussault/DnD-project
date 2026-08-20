import { Ability } from "~dtos/enums/ability";
import { SkillName } from "~dtos/enums/skill-name";

export interface Skill {
  name: SkillName;
  modifier: Ability;
}

export const ACROBATICS: Skill = {
  name: SkillName.ACROBATICS,
  modifier: Ability.DEXTERITY,
};

export const ANIMAL_HANDLING: Skill = {
  name: SkillName.ANIMAL_HANDLING,
  modifier: Ability.WISDOM,
};

export const ARCANA: Skill = {
  name: SkillName.ARCANA,
  modifier: Ability.INTELLIGENCE,
};

export const ATHLETICS: Skill = {
  name: SkillName.ATHLETICS,
  modifier: Ability.STRENGTH,
};

export const DECEPTION: Skill = {
  name: SkillName.DECEPTION,
  modifier: Ability.CHARISMA,
};

export const HISTORY: Skill = {
  name: SkillName.HISTORY,
  modifier: Ability.INTELLIGENCE,
};

export const INSIGHT: Skill = {
  name: SkillName.INSIGHT,
  modifier: Ability.WISDOM,
};
export const INTIMIDATION: Skill = {
  name: SkillName.INTIMIDATION,
  modifier: Ability.CHARISMA,
};

export const INVESTIGATION: Skill = {
  name: SkillName.INVESTIGATION,
  modifier: Ability.INTELLIGENCE,
};

export const MEDICINE: Skill = {
  name: SkillName.MEDICINE,
  modifier: Ability.WISDOM,
};

export const NATURE: Skill = {
  name: SkillName.NATURE,
  modifier: Ability.INTELLIGENCE,
};

export const PERCEPTION: Skill = {
  name: SkillName.PERCEPTION,
  modifier: Ability.WISDOM,
};
export const PERFORMANCE: Skill = {
  name: SkillName.PERFORMANCE,
  modifier: Ability.CHARISMA,
};

export const PERSUASION: Skill = {
  name: SkillName.PERSUASION,
  modifier: Ability.CHARISMA,
};

export const RELIGION: Skill = {
  name: SkillName.RELIGION,
  modifier: Ability.INTELLIGENCE,
};

export const SLEIGHT_OF_HAND: Skill = {
  name: SkillName.SLEIGHT_OF_HAND,
  modifier: Ability.DEXTERITY,
};

export const STEALTH: Skill = {
  name: SkillName.STEALTH,
  modifier: Ability.DEXTERITY,
};
export const SURVIVAL: Skill = {
  name: SkillName.SURVIVAL,
  modifier: Ability.WISDOM,
};

export const SKILLS: Skill[] = [
  ACROBATICS,
  ANIMAL_HANDLING,
  ARCANA,
  ATHLETICS,
  DECEPTION,
  HISTORY,
  INSIGHT,
  INTIMIDATION,
  INVESTIGATION,
  MEDICINE,
  NATURE,
  PERCEPTION,
  PERFORMANCE,
  PERSUASION,
  RELIGION,
  SLEIGHT_OF_HAND,
  STEALTH,
  SURVIVAL,
];
