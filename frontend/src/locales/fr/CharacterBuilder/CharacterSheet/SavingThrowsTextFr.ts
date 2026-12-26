import SavingThrowsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SavingThrowsText";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { SpeciesFeatureNameTextFr } from "../Species/SpeciesFeatureNameTextFr";
import { ConditionTextFr } from "./ConditionTextFr";
import { ProficiencyLevelTextFr } from "./ProficiencyLevelTextFr";

export const SavingThrowsTextFr: SavingThrowsText = {
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
  abilities: AbilityTextFr,
  proficiencyLevels: ProficiencyLevelTextFr,
  savingThrow: (ability) => `Jet de sauvegarde de ${ability}`,
  manage: "Gérer",
  savingThrows: "Jets de sauvegarde",
  classFeaturesNames: ClassFeatureTextFr,
  speciesFeaturesNames: SpeciesFeatureNameTextFr,
  featNames: FeatTextFr,
  conditionNames: ConditionTextFr,
  spellSavingThrowAdvantage: "contre les sorts",
  spellAndMagicAdvantage: "contre les sorts et effets magiques",
  equipmentDisadvantage: (abilityAdvantage) =>
    `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
      .substring(0, 3)
      .toUpperCase()} quand vous ne maîtrisez pas l'armure portée`,
  savingThrowAdvantage: (abilityAdvantage) =>
    `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
      .substring(0, 3)
      .toUpperCase()}`,
  savingThrowBonus: (bonus) => `+${bonus} sur les saves`,
  conditionDisadvantage: (abilityAdvantage) =>
    `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
      .substring(0, 3)
      .toUpperCase()}`,
  exhaustionDisadvantage: "sur tous les saves",
  exhaustionLevelSource: (level) => `Épuisement niveau ${level}`,
  slideover: {
    customizationTitle: "Personnaliser",
    savingThrowModifiers: "Modificateurs de jet de sauvegarde",
    description:
      "Un jet de sauvegarde — aussi appelé un «save» — représente une tentative de résister à un sort, à un piège, à un poison, à une maladie, ou à une menace similaire. Vous ne décidez généralement pas de faire un jet de sauvegarde ; vous êtes forcé de le faire parce que votre personnage ou monstre est en danger.",
    howToRoll:
      "Pour faire un jet de sauvegarde, lancez un d20 et ajoutez le modificateur d'aptitude approprié. Par exemple, vous utilisez le modificateur de Dextérité pour un jet de sauvegarde de Dextérité.",
    modifiers:
      "Un jet de sauvegarde peut être modifié par un bonus ou un malus situationnel et peut être affecté par l'avantage et le désavantage, comme déterminé par le DM.",
    proficiencies:
      "Chaque classe donne la maîtrise d'au moins deux jets de sauvegarde. Le magicien, par exemple, est compétent dans les sauvegardes d'Intelligence. Comme pour les compétences, la maîtrise d'un jet de sauvegarde permet à un personnage d'ajouter son bonus de maîtrise aux jets de sauvegarde effectués en utilisant un score d'aptitude particulier. Certains monstres ont également des compétences de jet de sauvegarde.",
    difficultyClass:
      "La Classe de Difficulté pour un jet de sauvegarde est déterminée par l'effet qui le cause. Par exemple, la DC pour un jet de sauvegarde autorisé par un sort est déterminée par la capacité de lancement de sorts du lanceur et son bonus de maîtrise.",
    resultOutcome:
      "Le résultat d'un jet de sauvegarde réussi ou raté est également détaillé dans l'effet qui permet le jet de sauvegarde. Habituellement, un jet de sauvegarde réussi signifie qu'une créature ne subit aucun mal, ou un mal réduit, d'un effet.",
    selectOptions: FormsTextFr,
    form: {
      sourcePlaceholder: "Notes de la source...",
      overrideScore: "Remplacer le jet de sauvegarde",
      magicBonus: "Bonus magique du jet de sauvegarde",
      additionalBonus: "Autres bonus du jet de sauvegarde",
      proficiencyLevel: "Niveau de maîtrise du jet de sauvegarde",
    },
  },
};
