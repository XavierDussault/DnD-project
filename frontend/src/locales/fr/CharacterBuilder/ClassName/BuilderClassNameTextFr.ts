import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { ClassModalTextFr } from "./ClassModalTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { ManageXpModalTextFr } from "./ManageXpModalTextFr";
import { ManageHpModalTextFr } from "./ManageHpModalTextFr";

export const BuilderClassNameTextFr: BuilderClassNameText = {
  title: "Choisir une classe",
  coreRules: "Règles de base",
  legacy: "Ancienne règles (inclus les règles de 2014)",
  otherSource: "Autre source",
  characterLevel: "Niveau du personnage",
  manageXp: "Gérer l'XP",
  milestoneAdvancement: "Avancement par étape",
  maxHitPoints: "Max points vie",
  hitDice: "Dés de vie",
  manageHp: "Gérer les PVs",
  classModal: ClassModalTextFr,
  xpModal: ManageXpModalTextFr,
  hpModal: ManageHpModalTextFr,
  classNames: CharacterClassTextFr,
  explanations: [
    {
      title: "Choisissez votre classe",
      paragraphs: [
        {
          content: [
            "Commencez par choisir une classe pour votre personnage. Chaque aventurier est un membre d’une classe. La classe décrit sommairement la vocation d’un personnage, les talents spéciaux qu’il possède et les tactiques qu’il est plus susceptible d’employer lorsqu’il explore un donjon, combat des monstres ou engage une négociation tendue.",
          ],
        },
        {
          content: [
            "Votre personnage reçoit un certain nombre d’avantages de la classe choisie. Ces fonctionnalités sont des capacités (comme lancer des sorts) qui distinguent votre personnage des membres d’autres classes. Vous gagnez également un certain nombre de compétences: armes, habiletés, jet de sauvegarde, et parfois des outils. Vos compétences définissent beaucoup de choses que votre personnage peut faire particulièrement bien, de l’utilisation de certaines armes à la déclaration d’un mensonge convaincant.",
          ],
        },
      ],
    },
    {
      title: "Multiclasse",
      paragraphs: [
        {
          content: [
            "Les aventuriers avancent parfois dans plus d’une classe. Un Roublard peut changer de direction dans la vie et prêter le serment d’un Paladin, un Barbare peut découvrir une capacité magique latente et s’adonner à la classe Sorcier tout en continuant à progresser en tant que Barbare.",
          ],
        },
        {
          content: [
            "Les règles optionnelles pour combiner des classes de cette façon sont appelées Multiclasse.",
          ],
        },
      ],
    },
  ],
};
