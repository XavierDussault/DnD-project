import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { ActionTextFr } from "../../ActionTextFr";
import { AlignmentTextFr } from "../../Character/AlignmentTextFr";
import { SizeTextFr } from "../../Character/SizeTextFr";
import { SkillNameTextFr } from "../../Character/SkillNameTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { BackgroundFeatureNameTextFr } from "../Background/BackgroundFeatureNameTextFr";
import { BackgroundNameTextFr } from "../Background/BackgroundNameTextFr";
import { CharacteristicsTextFr } from "../Background/CharacteristicsTextFr";
import { TraitDescriptionFr } from "../Background/TraitDescriptionFr";
import { TraitTextFr } from "../Background/TraitTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";

export const CharacterBackgroundTextFr: CharacterBackgroundText = {
  background: "Historique",
  all: "Tout",
  sections: {
    background: "Historique",
    characteristics: "Caractéristiques",
    appearance: "Apparence",
  },
  backgroundSection: {
    names: BackgroundNameTextFr,
    feature: "Aptitude",
    featureNames: BackgroundFeatureNameTextFr,
    suggestedCharacteristics: "Personnalités suggérées",
    noBackgroundFeature:
      "Votre aptitude d'historique de personnage s'affichera dans cette section une fois choisie.",
    skills: SkillNameTextFr,
    tools: ToolsTextFr,
    noChoiceMade: "Aucun choix effectué",
    addAction: ActionTextFr.add,
    random: ActionTextFr.random,
    characteristicsUpdated: "Caractéristiques mises à jour",
    traits: TraitTextFr,
  },
  characteristicsSection: {
    size: "Taille",
    alignments: AlignmentTextFr,
    sizes: SizeTextFr,
    ...CharacteristicsTextFr,
    characteristicsAndDetails: "Caractéristiques et détails",
    lifestyle: "Style de vie",
    select: FormsTextFr,
    add: "+ Ajouter",
    characteristicsUpdated: "Caractéristiques mises à jour",
    suggestions: "Suggestions",
    characteristicDescriptions: TraitDescriptionFr,
    textAreaPlaceHolder: (value: string) =>
      `Ajouter ${value.toLocaleLowerCase("fr")} ici...`,
    addAction: ActionTextFr.add,
    random: ActionTextFr.random,
    chooseBackground: "Choisissez un historique pour obtenir des suggestions.",
  },
  addAppearance: "+ Ajouter des informations sur l'apparence",
  appearanceUpdated: "Apparence mise à jour",
  textAreaPlaceHolder: "Ajouter l'apparence ici...",
};
