import { Ability } from "~dtos/enums/ability";

export interface Skill {
  name: string;
  modifier: Ability;
}

// Define constants for each skill
export const ATHLETICS: Skill = {
  name: "Athletics",
  modifier: Ability.STRENGTH,
};

export const ACROBATICS: Skill = {
  name: "Acrobatics",
  modifier: Ability.DEXTERITY,
};

export const SLEIGHT_OF_HAND: Skill = {
  name: "Sleight of Hand",
  modifier: Ability.DEXTERITY,
};

export const STEALTH: Skill = {
  name: "Stealth",
  modifier: Ability.DEXTERITY,
};

export const ARCANA: Skill = {
  name: "Arcana",
  modifier: Ability.INTELLIGENCE,
};

export const HISTORY: Skill = {
  name: "History",
  modifier: Ability.INTELLIGENCE,
};

export const INVESTIGATION: Skill = {
  name: "Investigation",
  modifier: Ability.INTELLIGENCE,
};

export const NATURE: Skill = {
  name: "Nature",
  modifier: Ability.INTELLIGENCE,
};

export const RELIGION: Skill = {
  name: "Religion",
  modifier: Ability.INTELLIGENCE,
};

export const ANIMAL_HANDLING: Skill = {
  name: "Animal Handling",
  modifier: Ability.WISDOM,
};

export const INSIGHT: Skill = {
  name: "Insight",
  modifier: Ability.WISDOM,
};

export const MEDICINE: Skill = {
  name: "Medicine",
  modifier: Ability.WISDOM,
};

export const PERCEPTION: Skill = {
  name: "Perception",
  modifier: Ability.WISDOM,
};

export const SURVIVAL: Skill = {
  name: "Survival",
  modifier: Ability.WISDOM,
};

export const DECEPTION: Skill = {
  name: "Deception",
  modifier: Ability.CHARISMA,
};

export const INTIMIDATION: Skill = {
  name: "Intimidation",
  modifier: Ability.CHARISMA,
};

export const PERFORMANCE: Skill = {
  name: "Performance",
  modifier: Ability.CHARISMA,
};

export const PERSUASION: Skill = {
  name: "Persuasion",
  modifier: Ability.CHARISMA,
};

export const SKILLS: Skill[] = [
  ATHLETICS,
  ACROBATICS,
  SLEIGHT_OF_HAND,
  STEALTH,
  ARCANA,
  HISTORY,
  INVESTIGATION,
  NATURE,
  RELIGION,
  ANIMAL_HANDLING,
  INSIGHT,
  MEDICINE,
  PERCEPTION,
  SURVIVAL,
  DECEPTION,
  INTIMIDATION,
  PERFORMANCE,
  PERSUASION,
];
