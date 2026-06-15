import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";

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
    topLine: "Classe",
    bottomLine: "d'armure",
    equipmentNames: {
      ...EquipmentNameTextFr,
      ...ArmorCategoryTextFr,
      ...WeaponsTextFr,
      ...ToolsTextFr,
    },
    slideover: {
      armorClass: "Classe d'armure",
      description:
        "Votre Classe d'armure (CA) représente la qualité de votre personnage pour éviter d'être blessé en combat. Les éléments qui contribuent à votre CA incluent l'armure que vous portez, le bouclier que vous portez, et votre modificateur de Dextérité. Tous les personnages ne portent pas d'armure ou de bouclier, cependant. Sans armure ni bouclier, la CA de votre personnage équivaut à 10 + son modificateur de Dextérité. Si votre personnage porte une armure, un bouclier, ou les deux, calculez sa CA en utilisant les règles de la section Équipement. Notez votre CA sur votre fiche de personnage.",
      customizationTitle: "Personnaliser",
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
        currentAC: "Remplacer CA",
        baseAC: "Remplacer armure de Base + DEX",
        magicBonuses: "Bonus magique additionnel",
        additionalBonus: "Autres bonus",
        sourcePlaceholder: "Notes de la source...",
      },
    },
  },
};
