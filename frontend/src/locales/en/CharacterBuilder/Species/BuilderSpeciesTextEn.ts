import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { LanguageTextEn } from "../../Character/LanguageTextEn";
import { ManeuverTextEn } from "../../Character/ManeuverTextEn";
import { SkillNameTextEn } from "../../Character/SkillNameTextEn";
import { SpellTextEn } from "../../Character/SpellTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { DragonColorTextEn } from "./DragonColorTextEn";
import { SpecieModalTextEn } from "./SpecieModalTextEn";
import { SpeciesFeatureNameTextEn } from "./SpeciesFeatureNameTextEn";
import { SpeciesNameTextEn } from "./SpeciesNameTextEn";

export const BuilderSpeciesTextEn: BuilderSpeciesText = {
  chooseTitle: "Choose Origin: Species",
  changeTitle: "Change Origin: Species",
  changeSpecies: "Change Species",
  currentSpecies: "Current Species",
  keepSpecies: "Keep Species",
  coreRules: "Core Rules",
  legacy: "2014 Core Rules",
  otherSource: "Other Source",
  expendedRules: "Expended Rules",
  speciesChangeSuccess: "New species selected",
  tabs: { speciesTraits: "Species Traits", originManager: "Origin Manager" },
  specieModal: SpecieModalTextEn,
  species: SpeciesNameTextEn,
  features: SpeciesFeatureNameTextEn,
  abilityScores: AbilityTextEn,
  feats: FeatTextEn,
  damageType: DamageTypeTextEn,
  maneuver: ManeuverTextEn,
  spell: SpellTextEn,
  skills: SkillNameTextEn,
  tools: ToolsTextEn,
  languages: LanguageTextEn,
  dragonColor: DragonColorTextEn,
  explanations: [
    {
      title: "Choose your Species",
      paragraphs: [
        {
          content: [
            "Choose a species in the next step. Your choice of species affects many different aspects of your character. It establishes fundamental qualities that exist throughout your character’s adventuring career. When making this decision, keep in mind the kind of character you want to play.",
          ],
        },
        {
          content: [
            "For example, a halfling could be a good choice for a sneaky rogue, a dwarf makes a tough warrior, and an elf can be a master of arcane magic.",
          ],
        },
        {
          content: [
            "Your character species not only affects your ability scores and traits but also provides the cues for building your character’s story. Each species’ description includes information to help you roleplay a character of that species, including personality, physical appearance, features of society, and alignment tendencies.",
          ],
        },
        {
          content: [
            "These details are suggestions to help you think about your character; adventurers can deviate widely from the norm for their species. It’s worthwhile to consider why your character is different, as a helpful way to think about your character’s background and personality.",
          ],
        },
      ],
    },
    {
      title: "Traits",
      paragraphs: [
        {
          content: [
            "The description of each species includes traits that are common to members of that species. The following entries appear among the traits of most species.",
          ],
        },
        {
          title: "Age",
          content: [
            "The age entry notes the age when a member of the species is considered an adult, as well as the species’ expected lifespan. This information can help you decide how old your character is at the start of the game. You can choose any age for your character, which could provide an explanation for some of your ability scores.",
            "For example, if you play a young or very old character, your age could explain a particularly low Strength or Constitution score, while advanced age could account for a high Intelligence or Wisdom.",
          ],
        },
        {
          title: "Size",
          content: [
            "Characters of most species are Medium, a size category including creatures that are roughly 4 to 8 feet tall. Members of a few species are Small (between 2 and 4 feet tall), which means that certain rules of the game affect them differently.",
          ],
        },
        {
          title: "Speed",
          content: [
            "Your speed determines how far you can move when traveling and fighting.",
          ],
        },
        {
          title: "Languages",
          content: [
            "By virtue of your species, your character can speak, read, and write certain languages.",
          ],
        },
      ],
    },
  ],
};
