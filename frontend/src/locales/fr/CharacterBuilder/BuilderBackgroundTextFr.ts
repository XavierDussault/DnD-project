import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { FormsTextFr } from "../FormsTextFr";
import { SkillsTextFr } from "../Character/SkillsTextFr";
import { NoteTextFr } from "./Background/NoteTextFr";
import { CharacteristicsTextFr } from "./Background/CharacteristicsTextFr";
import { ActionTextFr } from "../ActionTextFr";
import { BackgroundFeatureNameTextFr } from "./Background/BackgroundFeatureNameTextFr";
import { BackgroundNameTextFr } from "./Background/BackgroundNameTextFr";
import { ToolsTextFr } from "../Character/ToolsTextFr";
import { LanguageTextFr } from "../Character/LanguageTextFr";
import { AlignmentTextFr } from "../Character/AlignmentTextFr";
import { LifestyleTextFr } from "../Character/LifestyleTextFr";

export const BuilderBackgroundTextFr: BuilderBackgroundText = {
  title: "Choisir une origine: Historique",
  select: FormsTextFr,
  skillSection: {
    header: "Maîtrise d'habileté",
    values: SkillsTextFr,
  },
  toolSection: { header: "Maîtrise d'outils", values: ToolsTextFr },
  language: "Maîtrise de langue",
  feature: "Aptitude d'historique",
  suggestedCharacteristics: "Personnalités suggérées",

  details: "Détails du personnage",
  physical: "Caractéristiques physiques",
  personnalCharacteristics: "Caractéristiques personnelles",
  notes: { ...NoteTextFr, title: "Notes" },
  characteristics: CharacteristicsTextFr,
  add: ActionTextFr.add,
  edit: ActionTextFr.edit,
  random: ActionTextFr.random,
  backgroundFeature: BackgroundFeatureNameTextFr,
  background: BackgroundNameTextFr,
  skills: SkillsTextFr,
  tools: ToolsTextFr,
  languages: LanguageTextFr,
  alignment: AlignmentTextFr,
  lifestyle: LifestyleTextFr,
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: ActionTextFr.save,
  },
  explanations: [
    {
      title: "Passé",
      paragraphs: [
        {
          content: [
            "Le parcours de votre personnage décrit son origine, sa profession et sa place dans le monde de D&D.",
          ],
        },
        {
          content: [
            "Les passés provenant de la catégorie du Core D&D donnent à votre personnage des augmentations de score d’aptitudes, une caractéristiques selon l’origine et des compétences dans des aptitudes et des outils spécifiques.",
          ],
        },
        {
          content: [
            "Les passés provenant d’autres sources donnent à votre personnage une caractéristique supplémentaire (un avantage général) et la maîtrise de deux aptitudes, et il pourrait également vous donner des langues supplémentaires ou la compétence avec certains types d’outils.",
          ],
        },
      ],
    },
    {
      title: "Décrivez votre personnage",
      paragraphs: [
        {
          content: [
            "Dans cette étape, vous allez donner vie à votre personnage en tant que personne. Votre personnage a besoin d’un nom.",
          ],
        },
        {
          content: [
            "Vous devrez décider de l’apparence et de la personnalité de votre personnage. Choisissez l’alignement de votre personnage (la boussole morale qui guide ses décisions) et les idéaux. Identifiez les choses que votre personnage chérit le plus, ses obligations, ainsi que les défauts qui pourraient un jour le compromettre.",
          ],
        },
      ],
    },
  ],
};
