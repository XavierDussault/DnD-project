import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { ActionTextEn } from "../../ActionTextEn";
import { AlignmentTextEn } from "../../Character/AlignmentTextEn";
import { SizeTextEn } from "../../Character/SizeTextEn";
import { SkillNameTextEn } from "../../Character/SkillNameTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { BackgroundFeatureNameTextEn } from "../Background/BackgroundFeatureNameTextEn";
import { BackgroundNameTextEn } from "../Background/BackgroundNameTextEn";
import { CharacteristicsTextEn } from "../Background/CharacteristicsTextEn";
import { TraitDescriptionEn } from "../Background/TraitDescriptionTextEn";
import { TraitTextEn } from "../Background/TraitTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";

export const CharacterBackgroundTextEn: CharacterBackgroundText = {
  background: "Background",
  all: "All",
  sections: {
    background: "Background",
    characteristics: "Characteristics",
    appearance: "Appearance",
  },
  backgroundSection: {
    names: BackgroundNameTextEn,
    feature: "Feature",
    featureNames: BackgroundFeatureNameTextEn,
    suggestedCharacteristics: "Suggested Characteristics",
    noBackgroundFeature:
      "Your character's background feature will display in this section once chosen.",
    skills: SkillNameTextEn,
    tools: ToolsTextEn,
    noChoiceMade: "No choice made",
    addAction: ActionTextEn.add,
    random: ActionTextEn.random,
    characteristicsUpdated: "Characteristics updated",
    traits: TraitTextEn,
  },
  characteristicsSection: {
    size: "Size",
    alignments: AlignmentTextEn,
    sizes: SizeTextEn,
    ...CharacteristicsTextEn,
    characteristicsAndDetails: "Characteristics and Details",
    lifestyle: "Lifestyle",
    select: FormsTextEn,
    add: "+ Add",
    characteristicsUpdated: "Characteristics updated",
    suggestions: "Suggestions",
    textAreaPlaceHolder: (value: string) =>
      `Add ${value.toLocaleLowerCase("en")} here...`,
    characteristicDescriptions: TraitDescriptionEn,
    addAction: ActionTextEn.add,
    random: ActionTextEn.random,
    chooseBackground: "Choose a background to get suggestions.",
  },
  addAppearance: "+ Add Appearance information",
  appearanceUpdated: "Appearance updated",
  textAreaPlaceHolder: "Add appearance here...",
};
