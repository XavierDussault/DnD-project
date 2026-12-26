import SkillsText from "@/locales/interfaces/CharacterBuilder/SkillsText";
import { SkillName } from "~dtos/enums/skill-name";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { SkillNameTextFr } from "../../Character/SkillNameTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { ConditionTextFr } from "./ConditionTextFr";
import { ProficiencyLevelTextFr } from "./ProficiencyLevelTextFr";

export const SkillsTextFr: SkillsText = {
  proficiency: "Maîtrise",
  modifier: "Modificateur",
  proficiencyAbbreviation: "Maîtr",
  modifierAbbreviation: "Mod",
  skillHeader: "Habileté",
  bonusHeader: "Bonus",
  manageSkills: "Habiletés",
  skills: SkillNameTextFr,
  abilities: AbilityTextFr,
  proficiencyLevels: ProficiencyLevelTextFr,
  slideover: {
    customizationTitle: "Personnaliser",
    equipmentNames: {
      ...EquipmentNameTextFr,
      ...ArmorCategoryTextFr,
      ...WeaponsTextFr,
      ...ToolsTextFr,
    },
    classFeaturesNames: ClassFeatureTextFr,
    featNames: FeatTextFr,
    conditionNames: ConditionTextFr,
    equipmentDisadvantage: "ne maîtrise pas l'armure portée",
    exhaustionLevelSource: (level) => `Épuisement niveau ${level}`,
    description: {
      [SkillName.ACROBATICS]:
        "Acrobaties vous permet de faire des acrobaties, de vous équilibrer sur une surface étroite, de grimper sans équipement, ou de sauter.",
      [SkillName.ANIMAL_HANDLING]:
        "Dressage vous permet de calmer ou d'entraîner un animal, ou de faire en sorte qu'un animal se comporte d'une certaine manière.",
      [SkillName.ARCANA]:
        "Arcanes vous permet de rappeler des connaissances sur les sorts, les objets magiques, et les plans d'existence.",
      [SkillName.ATHLETICS]:
        "Athlétisme vous permet de sauter plus loin que normalement, de rester à flot dans l'eau agitée, ou de casser quelque chose.",
      [SkillName.DECEPTION]:
        "Tromperie vous permet de dire un mensonge convaincant, ou de porter un déguisement de manière convaincante.",
      [SkillName.HISTORY]:
        "Histoire vous permet de rappeler des connaissances sur les événements historiques, les personnes, les nations, et les cultures.",
      [SkillName.INSIGHT]:
        "Intuition vous permet de discerner l'humeur et les intentions d'une personne.",
      [SkillName.INTIMIDATION]:
        "Intimidation vous permet de redouter ou d'effrayer quelqu'un pour qu'il fasse ce que vous voulez.",
      [SkillName.INVESTIGATION]:
        "Investigation vous permet de trouver des informations obscures dans les livres, ou de déduire comment quelque chose fonctionne.",
      [SkillName.MEDICINE]:
        "Médecine vous permet de diagnostiquer une maladie, ou de déterminer ce qui a tué les récemment tués.",
      [SkillName.NATURE]:
        "Nature vous permet de rappeler des connaissances sur le terrain, les plantes, les animaux, et le temps.",
      [SkillName.PERCEPTION]:
        "Perception vous permet d'utiliser une combinaison de sens pour remarquer quelque chose qui est facile à rater.",
      [SkillName.PERFORMANCE]:
        "Performance vous permet de jouer un rôle, raconter une histoire, interpréter de la musique, ou danser.",
      [SkillName.PERSUASION]:
        "Persuasion vous permet de convaincre quelqu'un de manière honnête et gracieuse.",
      [SkillName.RELIGION]:
        "Religion vous permet de rappeler des connaissances sur les dieux, les rituels religieux, et les symboles sacrés.",
      [SkillName.SLEIGHT_OF_HAND]:
        "Escamotage vous permet de pick un sac, de cacher un objet portable, ou de faire du legerdemain.",
      [SkillName.STEALTH]:
        "Discrétion vous permet de vous échapper à l'attention en bougeant en douceur et en vous cachant derrière des choses.",
      [SkillName.SURVIVAL]:
        "Survie vous permet de suivre des traces, de forer, de trouver un sentier, ou d'éviter les dangers naturels.",
    },
    selectOptions: FormsTextFr,
    form: {
      sourcePlaceholder: "Notes de la source...",
      overrideScore: "Remplacer l'habilité",
      magicBonus: "Bonus magique d'habilité",
      additionalBonus: "Autres bonus d'habilité",
      proficiencyLevel: "Niveau de maîtrise",
      statOverride: "Remplacer l'attribut de l'habilité",
    },
  },
};
