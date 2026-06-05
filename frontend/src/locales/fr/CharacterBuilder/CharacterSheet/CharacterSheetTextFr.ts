import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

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
};
