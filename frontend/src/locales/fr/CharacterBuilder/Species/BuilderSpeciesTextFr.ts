import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { LanguageTextFr } from "../../Character/LanguageTextFr";
import { ManeuverTextFr } from "../../Character/ManeuverTextFr";
import { SkillNameTextFr } from "../../Character/SkillNameTextFr";
import { SpellTextFr } from "../../Character/SpellTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { DragonColorTextFr } from "./DragonColorTextFr";
import { SpecieModalTextFr } from "./SpecieModalTextFr";
import { SpeciesFeatureNameTextFr } from "./SpeciesFeatureNameTextFr";
import { SpeciesNameTextFr } from "./SpeciesNameTextFr";

export const BuilderSpeciesTextFr: BuilderSpeciesText = {
  chooseTitle: "Choisir l'origine: Espèce",
  changeTitle: "Changer l'origine: Espèce",
  changeSpecies: "Changer d'espèce",
  currentSpecies: "Espèce actuelle",
  keepSpecies: "Garder l'espèce",
  coreRules: "Règles de base",
  legacy: "Règles de base 2014",
  otherSource: "Autre source",
  speciesChangeSuccess: "Nouvelle espèce sélectionnée",
  expendedRules: "Règles étendues",
  tabs: {
    speciesTraits: "Traits d'espèce",
    originManager: "Gestionnaire d'origine",
  },
  specieModal: SpecieModalTextFr,
  species: SpeciesNameTextFr,
  features: SpeciesFeatureNameTextFr,
  abilityScores: AbilityTextFr,
  feats: FeatTextFr,
  damageType: DamageTypeTextFr,
  maneuver: ManeuverTextFr,
  spell: SpellTextFr,
  skills: SkillNameTextFr,
  tools: ToolsTextFr,
  languages: LanguageTextFr,
  dragonColor: DragonColorTextFr,
  explanations: [
    {
      title: "Choisissez votre espèce",
      paragraphs: [
        {
          content: [
            "À l’étape suivante, sélectionnez une espèce. Votre choix d’espèces affecte de nombreux aspects différents de votre personnage. Il établit les qualités fondamentales qui existent tout au long de la carrière d’aventurier de votre personnage. Lorsque vous prenez cette décision, gardez à l’esprit le type de personnage que vous voulez jouer.",
          ],
        },
        {
          content: [
            "Par exemple, un demi-homme pourrait être un bon choix pour un voleur sournois, un nain fait un guerrier coriace et un elfe peut être un maître de la magie arcane.",
          ],
        },
        {
          content: [
            "Votre espèce de personnage affecte non seulement vos scores d’attributs et les traits, mais fournit également les indices pour la construction de l’histoire de votre personnage. La description de chaque espèce comprend des informations pour vous aider à jouer un personnage de cette espèce, y compris la personnalité, l’apparence physique, les caractéristiques de la société et les tendances d’alignement.",
          ],
        },
        {
          content: [
            "Ces détails sont des suggestions pour vous aider à réfléchir à votre personnage; les aventuriers peuvent s’écarter largement de la norme pour leur espèce. Il est utile de considérer pourquoi votre personnage est différent, comme une façon utile de penser au passé et la personnalité de votre personnage.",
          ],
        },
      ],
    },
    {
      title: "Caractéristiques",
      paragraphs: [
        {
          content: [
            "La description de chaque espèce comprend des traits communs aux membres de cette espèce. Les entrées suivantes figurent parmi les caractéristiques de la plupart des espèces.",
          ],
        },
        {
          title: "Âge",
          content: [
            "L’âge indiqué indique l’âge auquel un membre de l’espèce est considéré comme adulte, ainsi que la durée de vie prévue de l’espèce. Ces informations peuvent vous aider à décider de l’âge de votre personnage au début du jeu. Vous pouvez choisir n’importe quel âge pour votre personnage, ce qui pourrait fournir une explication pour certains de vos scores d’attributs.",
            "Par exemple, si vous jouez un personnage jeune ou très âgé, votre âge pourrait expliquer un pointage de force ou de constitution particulièrement faible, tandis que l’âge avancé pourrait expliquer une intelligence ou une sagesse élevée.",
          ],
        },
        {
          title: "Taille",
          content: [
            "Les personnages de la plupart des espèces sont de taille moyenne, une catégorie de taille comprenant des créatures qui mesurent environ 4 à 8 pieds de haut. Les membres de quelques espèces sont petits (entre 2 et 4 pieds de haut), ce qui signifie que certaines règles du jeu les affectent différemment.",
          ],
        },
        {
          title: "Vitesse",
          content: [
            "Votre vitesse détermine la distance que vous pouvez parcourir en voyageant et en combattant.",
          ],
        },
        {
          title: "Langues",
          content: [
            "En vertu de votre espèce, votre personnage peut parler, lire et écrire certaines langues.",
          ],
        },
      ],
    },
  ],
};
