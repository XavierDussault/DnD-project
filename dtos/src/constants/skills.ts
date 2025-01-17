import { Ability } from "~dtos/enums/ability";

export interface Skill {
  name: string;
  modifier: Ability;
}

export const ACROBATICS: Skill = {
  name: "Acrobatics",
  modifier: Ability.DEXTERITY,
};

export const ANIMAL_HANDLING: Skill = {
  name: "Animal Handling",
  modifier: Ability.WISDOM,
};

export const ARCANA: Skill = {
  name: "Arcana",
  modifier: Ability.INTELLIGENCE,
};

export const ATHLETICS: Skill = {
  name: "Athletics",
  modifier: Ability.STRENGTH,
};

export const DECEPTION: Skill = {
  name: "Deception",
  modifier: Ability.CHARISMA,
};

export const HISTORY: Skill = {
  name: "History",
  modifier: Ability.INTELLIGENCE,
};

export const INSIGHT: Skill = {
  name: "Insight",
  modifier: Ability.WISDOM,
};
export const INTIMIDATION: Skill = {
  name: "Intimidation",
  modifier: Ability.CHARISMA,
};

export const INVESTIGATION: Skill = {
  name: "Investigation",
  modifier: Ability.INTELLIGENCE,
};

export const MEDICINE: Skill = {
  name: "Medicine",
  modifier: Ability.WISDOM,
};

export const NATURE: Skill = {
  name: "Nature",
  modifier: Ability.INTELLIGENCE,
};

export const PERCEPTION: Skill = {
  name: "Perception",
  modifier: Ability.WISDOM,
};
export const PERFORMANCE: Skill = {
  name: "Performance",
  modifier: Ability.CHARISMA,
};

export const PERSUASION: Skill = {
  name: "Persuasion",
  modifier: Ability.CHARISMA,
};

export const RELIGION: Skill = {
  name: "Religion",
  modifier: Ability.INTELLIGENCE,
};

export const SLEIGHT_OF_HAND: Skill = {
  name: "Sleight of Hand",
  modifier: Ability.DEXTERITY,
};

export const STEALTH: Skill = {
  name: "Stealth",
  modifier: Ability.DEXTERITY,
};
export const SURVIVAL: Skill = {
  name: "Survival",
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
