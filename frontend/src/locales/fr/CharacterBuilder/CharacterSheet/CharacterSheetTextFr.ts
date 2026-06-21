import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { SkillName } from "~dtos/enums/skill-name";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { SkillsTextFr } from "../../Character/SkillsTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { SpeciesFeatureNameTextFr } from "../Species/SpeciesFeatureNameTextFr";
import { ProficiencyLevelTextFr } from "./ProficiencyLevelTextFr";

const customizationTitle = "Personnaliser";
const equipmentNames = {
  ...EquipmentNameTextFr,
  ...ArmorCategoryTextFr,
  ...WeaponsTextFr,
  ...ToolsTextFr,
};
const sourcePlaceholder = "Notes de la source...";

export const CharacterSheetTextFr: CharacterSheetText = {
  proficiencyBonus: {
    topLine: "Bonus",
    bottomLine: "de maîtrise",
    slideover: {
      title: "Bonus de maîtrise",
      characterBonus:
        "Les personnages ont un bonus de maîtrise déterminé par leur niveau. L'échelle de ce bonus est déterminée par la table suivante :",
      scalingTable: createDescriptionTable(
        ["Niveau du personnage", "Bonus de maîtrise"],
        [
          ["1-4", "+2"],
          ["5-8", "+3"],
          ["9-12", "+4"],
          ["13-16", "+5"],
          ["17-20", "+6"],
        ],
      ),
      monsterBonus:
        "Les monstres ont également ce bonus, qui est incorporé dans leurs blocs de statistiques. Le bonus est utilisé dans les règles concernant les tests d'aptitude, les jets de sauvegarde et les jets d'attaque.",
      usesLimit:
        "Votre bonus de maîtrise ne peut pas être ajouté à un seul lancer de dé ou à un autre nombre plus d'une fois. Par exemple, si deux règles différentes indiquent que vous pouvez ajouter votre bonus de maîtrise à un jet de sauvegarde de Sagesse, vous ajoutez tout de même le bonus une seule fois lorsque vous effectuez la sauvegarde.",
      bonusFactor:
        "Occasionnellement, votre bonus de maîtrise peut être multiplié ou divisé (doublé ou réduit de moitié, par exemple) avant que vous ne l'appliquiez. Par exemple, la caractéristique Expertise du voleur double le bonus de maîtrise pour certains tests d'aptitude. Si une circonstance suggère que votre bonus de maîtrise s'applique plus d'une fois au même jet, vous l'ajoutez toujours une seule fois et vous le multipliez ou le divisez une seule fois.",
      otherFactors:
        "De la même manière, si une caractéristique ou un effet vous permet de multiplier votre bonus de maîtrise lorsque vous effectuez un test d'aptitude qui ne bénéficierait normalement pas de votre bonus de maîtrise, vous n'ajoutez toujours pas le bonus au test. Pour ce test, votre bonus de maîtrise est de 0, étant donné que multiplier 0 par n'importe quel nombre donne toujours 0. Par exemple, si vous n'avez pas de compétence dans la compétence Histoire, vous ne bénéficiez d'aucun avantage d'une caractéristique qui vous permet de doubler votre bonus de maîtrise lorsque vous effectuez des tests d'Intelligence (Histoire).",
      generalRules:
        "En général, vous ne multipliez pas votre bonus de maîtrise pour les jets d'attaque ou les jets de sauvegarde. Si une caractéristique ou un effet vous permet de le faire, ces mêmes règles s'appliquent.",
    },
  },
  heroicInspiration: {
    heroicInspiration: "Inspiration héroïque",
    description:
      "Parfois, le DM ou une règle vous donne une Inspiration héroïque. Si vous avez une Inspiration héroïque, vous pouvez la dépenser pour relancer n'importe quel dé immédiatement après l'avoir lancé, et vous devez utiliser le nouveau lancer.",
    onlyOne:
      "<strong><em>Un seul à la fois.</em></strong> Vous ne pouvez jamais avoir plus d'une instance d'Inspiration héroïque. Si quelque chose vous donne une Inspiration héroïque et que vous l'avez déjà, vous pouvez la donner à un personnage joueur dans votre groupe qui n'en a pas.",
    gainInspiration:
      "<strong><em>Obtention d'Inspiration héroïque.</em></strong> Votre DM peut vous donner une Inspiration héroïque pour une variété de raisons. Typiquement, les DMs la décernent lorsque vous faites quelque chose particulièrement héroïque, en personnage, ou divertissant. C'est une récompense pour rendre le jeu plus amusant pour tout le monde.",
    otherRules:
      "D'autres règles peuvent permettre à votre personnage de gagner une Inspiration héroïque indépendamment de la décision du DM. Par exemple, les personnages humains commencent chaque jour avec une Inspiration héroïque.",
  },
  initiative: {
    label: "Initiative",
    slideover: {
      scoreCalculationDescription:
        "Les scores d'initiative peuvent remplacer les lancers de dés selon la discrétion de votre DM. Votre score d'initiative équivaut à 10 plus votre modificateur de DEX.",
      initiativeScore: "Score d'initiative",
      withAdvantage: "Avec Avantage",
      withDisadvantage: "Avec Désavantage",
      objective:
        "L'initiative détermine l'ordre des tours pendant le combat. Lorsque le combat commence, chaque participant lance l'initiative ; ils effectuent un test de Dextérité qui détermine leur place dans l'ordre d'initiative. Le DM lance pour les monstres.",
      surprise:
        "<strong><em>Surprise.</em></strong> Si un combattant est surpris par le début du combat, ce combattant a un Désavantage sur son jet d'initiative. Par exemple, si un embusqué commence le combat alors qu'il est caché d'un ennemi qui n'est pas conscient que le combat commence, cet ennemi est surpris.",
      order:
        "<strong><em>Ordre d'initiative.</em></strong> Le total du lancer d'un combattant est appelé son score d'initiative, ou Initiative en abrégé. Le DM classe les combattants, du plus élevé au plus bas Initiative. C'est l'ordre dans lequel ils agissent pendant chaque round. L'ordre d'initiative reste le même de round en round.",
      ties: "<strong><em>Égalités.</em></strong> Si une égalité se produit, le DM décide de l'ordre parmi les monstres à égalité, et les joueurs décident de l'ordre parmi les personnages à égalité. Le DM décide de l'ordre si l'égalité est entre un monstre et un personnage joueur.",
      replacementRule:
        "Parfois, un DM peut faire utiliser les scores d'initiative de ses combattants au lieu de lancer l'initiative. Votre score d'initiative équivaut à 10 plus votre modificateur de Dextérité. Si vous avez l'Avantage sur les jets d'initiative, augmentez votre score d'initiative de 5. Si vous avez le Désavantage sur ces jets, diminuez ce score de 5.",
    },
  },
  armorClass: {
    equipmentNames,
    topLine: "Classe",
    bottomLine: "d'armure",
    slideover: {
      customizationTitle,
      armorClass: "Classe d'armure",
      description:
        "Votre Classe d'armure (CA) représente la qualité de votre personnage pour éviter d'être blessé en combat. Les éléments qui contribuent à votre CA incluent l'armure que vous portez, le bouclier que vous portez, et votre modificateur de Dextérité. Tous les personnages ne portent pas d'armure ou de bouclier, cependant. Sans armure ni bouclier, la CA de votre personnage équivaut à 10 + son modificateur de Dextérité. Si votre personnage porte une armure, un bouclier, ou les deux, calculez sa CA en utilisant les règles de la section Équipement. Notez votre CA sur votre fiche de personnage.",
      override: "Remplacé",
      factorLabels: {
        baseArmor: "Armure de base",
        armor: "Armure",
        shield: "Bouclier",
        dexterityBonus: "Bonus de Dextérité",
        armorAndDexBonus: "Armure de base + DEX (Remplacé)",
        unarmoredBonus: "Bonus sans armure",
        magicBonus: "Bonus magique",
        miscBonus: "Bonus divers",
      },
      sourceLabels: {
        none: "Aucune",
        unarmoredDefense: "Défense sans armure",
      },
      form: {
        sourcePlaceholder,
        currentAC: "Remplacer CA",
        baseAC: "Remplacer armure de Base + DEX",
        magicBonuses: "Bonus magique additionnel",
        additionalBonus: "Autres bonus",
      },
    },
  },
  skills: {
    proficiencyAbbreviation: "Maîtr",
    modifierAbbreviation: "Mod",
    skillHeader: "Habiteté",
    bonusHeader: "Bonus",
    manageSkills: "Habiletés",
    skills: SkillsTextFr,
    abilities: AbilityTextFr,
    proficiencyLevels: ProficiencyLevelTextFr,
    slideover: {
      customizationTitle,
      equipmentNames,
      classFeaturesNames: ClassFeatureTextFr,
      featNames: FeatTextFr,
      equipmentDisadvantage: "ne maîtrise pas l'armure portée",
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
        [SkillName.MEDECINE]:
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
        sourcePlaceholder,
        overrideScore: "Remplacer l'habilité",
        magicBonus: "Bonus magique d'habilité",
        additionalBonus: "Autres bonus d'habilité",
        proficiencyLevel: "Niveau de maîtrise",
        statOverride: "Remplacer l'attribut de l'habilité",
      },
    },
  },
  savingThrows: {
    equipmentNames,
    abilities: AbilityTextFr,
    proficiencyLevels: ProficiencyLevelTextFr,
    savingThrow: (ability) => `Jet de sauvegarde de ${ability}`,
    savingThrows: "Jets de sauvegarde",
    classFeaturesNames: ClassFeatureTextFr,
    speciesFeaturesNames: SpeciesFeatureNameTextFr,
    featNames: FeatTextFr,
    spellSavingThrowAdvantage: "contre les sorts",
    spellAndMagicAdvantage: "contre les sorts et les effets magiques",
    equipmentDisadvantage: (abilityAdvantage) =>
      `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()} quand vous ne maîtrisez pas l'armure portée`,
    savingThrowAdvantage: (abilityAdvantage) =>
      `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()}`,
    savingThrowBonus: (bonus) => `+${bonus} sur les saves`,
    slideover: {
      customizationTitle,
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
        sourcePlaceholder,
        overrideScore: "Remplacer le jet de sauvegarde",
        magicBonus: "Bonus magique du jet de sauvegarde",
        additionalBonus: "Autres bonus du jet de sauvegarde",
        proficiencyLevel: "Niveau de maîtrise du jet de sauvegarde",
      },
    },
  },
};
