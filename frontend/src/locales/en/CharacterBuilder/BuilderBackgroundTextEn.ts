import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { FormsTextEn } from "../FormsTextEn";
import { SkillsTextEn } from "../Character/SkillsTextEn";
import { BackgroundFeatureNameTextEn } from "./Background/BackgroundFeatureNameTextEn";
import { ActionTextEn } from "../ActionTextEn";
import { NoteTextEn } from "./Background/NoteTextEn";
import { CharacteristicsTextEn } from "./Background/CharacteristicsTextEn";
import { BackgroundNameTextEn } from "./Background/BackgroundNameTextEn";
import { ToolsTextEn } from "../Character/ToolsTextEn";
import { LanguageTextEn } from "../Character/LanguageTextEn";
import { AlignmentTextEn } from "../Character/AlignmentTextEn";
import { LifestyleTextEn } from "../Character/LifestyleTextEn";

export const BuilderBackgroundTextEn: BuilderBackgroundText = {
  title: "Choose Origin: Background",
  select: FormsTextEn,
  skillSection: {
    header: "Skill Proficiencies",
    values: SkillsTextEn,
  },
  toolSection: { header: "Tool Proficiencies", values: ToolsTextEn },
  language: "Language Proficiencies",
  feature: "Background Feature",
  suggestedCharacteristics: "Suggested Characteristics",

  details: "Character Details",
  physical: "Physical Characteristics",
  personnalCharacteristics: "Personal Characteristics",
  notes: { ...NoteTextEn, title: "Notes" },
  characteristics: CharacteristicsTextEn,
  add: ActionTextEn.add,
  edit: ActionTextEn.edit,
  random: ActionTextEn.random,
  backgroundFeature: BackgroundFeatureNameTextEn,
  background: BackgroundNameTextEn,
  skills: SkillsTextEn,
  tools: ToolsTextEn,
  languages: LanguageTextEn,
  alignment: AlignmentTextEn,
  lifestyle: LifestyleTextEn,
  buttons: {
    cancelButton: ActionTextEn.cancel,
    confirmButton: ActionTextEn.save,
  },
  textAreaPlaceHolder: (value: string) =>
    `Add ${value.toLocaleLowerCase("en")} here...`,
  characteristicDescriptions: {
    personality:
      "What is your character like? How do their Ability Scores, like Wisdom or Charisma, contribute to their personality?",
    ideals:
      "What drives and motivates your character? What values do they hold most important? What are they fighting for?",
    bonds:
      "Whom does your character care most about? To what place do they feel a special connection? What is their most treasured possession?",
    flaws:
      "What are your character's vices or weaknesses? What do other people not like about them? What traits do they not like about themself? You can also consider their Ability Scores here.",
  },
  suggestions: "Suggestions",
  explanations: [
    {
      title: "Background",
      paragraphs: [
        {
          content: [
            "Your character’s background describes where they came from, their original occupation, and their place in the D&D world.",
          ],
        },
        {
          content: [
            "Backgrounds from the Core D&D source category give your character ability score increases, an Origin feat, and proficiencies in specific skills and tools.",
          ],
        },
        {
          content: [
            "Backgrounds from other sources give your character a background feature (a general benefit) and proficiency in two skills, and it might also give you additional languages or proficiency with certain kinds of tools.",
          ],
        },
      ],
    },
    {
      title: "Describe Your Character",
      paragraphs: [
        {
          content: [
            "In this step, you will flesh your character out as a person. Your character needs a name.",
          ],
        },
        {
          content: [
            "You’ll need to decide your character’s appearance and personality. Choose your character’s alignment (the moral compass that guides his or her decisions) and ideals. Identify the things your character holds most dear, called bonds, and the flaws that could one day undermine them.",
          ],
        },
      ],
    },
  ],
};
