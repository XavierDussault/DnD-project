import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { ActionTextFr } from "../../ActionTextFr";
import { AlignmentTextFr } from "../../Character/AlignmentTextFr";
import { LanguageTextFr } from "../../Character/LanguageTextFr";
import { LifestyleTextFr } from "../../Character/LifestyleTextFr";
import { SkillNameTextFr } from "../../Character/SkillNameTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { BackgroundFeatureNameTextFr } from "./BackgroundFeatureNameTextFr";
import { BackgroundNameTextFr } from "./BackgroundNameTextFr";
import { CharacteristicsTextFr } from "./CharacteristicsTextFr";
import { NoteTextFr } from "./NoteTextFr";

export const BuilderBackgroundTextFr: BuilderBackgroundText = {
  title: "Choisir une origine: Historique",
  select: FormsTextFr,
  skillSection: {
    header: "Maîtrise d'habileté",
    values: SkillNameTextFr,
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
  skills: SkillNameTextFr,
  tools: ToolsTextFr,
  languages: LanguageTextFr,
  alignment: AlignmentTextFr,
  lifestyle: LifestyleTextFr,
  characteristicsUpdated: "Caractéristiques mises à jour",
  notesUpdated: "Notes mises à jour",
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: ActionTextFr.save,
  },
  textAreaPlaceHolder: (value: string) => `${value} ici...`,
  characteristicDescriptions: {
    personality:
      "À quoi ressemble votre personnage? Comment ses caractéristiques, comme la Sagesse ou le Charisme, contribuent-elles à sa personnalité?",
    ideals:
      "Qu'est-ce qui motive votre personnage? Quelles sont ses valeurs les plus importantes? Pour quoi se bat-il?",
    bonds:
      "À qui votre personnage tient-il le plus? À quel endroit ressent-il un lien particulier? Quel est son bien le plus précieux?",
    flaws:
      "Quels sont les défauts ou les faiblesses de votre personnage? Qu'est-ce que les autres n'aiment pas chez lui? Quels traits de caractère n'apprécient-ils pas chez lui? Vous pouvez également prendre en compte ses caractéristiques.",
  },
  notesDescriptions: {
    organizations:
      "Votre personnage appartient-il à des organisations importantes? Des sociétés, des ordres, des sectes ou des agences?",
    allies:
      "Avec qui votre personnage s'associe-t-il? Lorsqu'il a besoin d'aide, se tourne-t-il vers ses proches, les disciples de sa divinité ou d'autres membres de son ordre? À quels groupes ou individus appartient-il?",
    enemies:
      "Qui votre personnage craint-il ou combat-il? A-t-il juré de débarrasser le monde des morts-vivants? S'oppose-t-il à un ordre ou à une organisation? A-t-il des ennemis spécifiques dans son passé?",
    backstory:
      "Parlez des origines de votre personnage. D'où vient-il? Comment a-t-il commencé à vivre des aventures? Comment a-t-il choisi sa classe?",
    other: "Tout ce que vous aimeriez mentionner à propos de votre personnage.",
  },
  suggestions: "Suggestions",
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
            "Les passés provenant de la catégorie du Core D&D donnent à votre personnage des augmentations de score d’attributs, une caractéristiques selon l’origine et des compétences dans des habiletés et des outils spécifiques.",
          ],
        },
        {
          content: [
            "Les passés provenant d’autres sources donnent à votre personnage une caractéristique supplémentaire (un avantage général) et la maîtrise de deux habiletés, et il pourrait également vous donner des langues supplémentaires ou la maîtrise avec certains types d’outils.",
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
