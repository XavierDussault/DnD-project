import { DeathSavingThrowsRulesText } from "@/locales/interfaces/CharacterBuilder/CharacterSheet/DeathSavingThrowsRulesText ";

export const DeathSavingThrowsRulesTextFr: DeathSavingThrowsRulesText = {
  title: "Règles des jets de sauvegarde de mort",
  description:
    "<em>Un personnage doit effectuer un jet de sauvegarde de mort (appelé aussi un save de mort) s'il commence son tour avec 0 point de vie.</em>",
  whenToRoll:
    "Lorsque vous commencez votre tour avec 0 point de vie, vous devez effectuer un jet de sauvegarde de mort pour déterminer si vous vous approchez de la mort ou si vous tenez bon. Contrairement aux autres jets de sauvegarde, celui-ci n'est pas lié à un score d'aptitude. Vous êtes maintenant dans les mains du destin.",
  successesAndFailures:
    "<strong><em>Three Successes/Failures.</em> </strong> Roll 1d20. If the roll is 10 or higher, you succeed. Otherwise, you fail. A success or failure has no effect by itself. On your third success, you become Stable. On your third failure, you die.",
  countingSuccessesAndFailures:
    "<strong><em>Comptage des succès et des échecs.</em></strong> Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez une trace des deux jusqu'à ce que vous ayez collecté trois du même type. Le nombre de chaque type est réinitialisé à zéro lorsque vous récupérez des points de vie ou que vous devenez stable.",
  rolling1Or20:
    "<strong><em>Lancer un 1 ou un 20.</em></strong> Lorsque vous obtenez un 1 sur le d20 pour un jet de sauvegarde de mort, vous subissez deux échecs. Si vous obtenez un 20 sur le d20, vous récupérez 1 point de vie.",
  damageAt0HitPoints:
    "<strong><em>Domages à 0 points de vie.</em></strong> Si vous subissez des dégâts pendant que vous avez 0 point de vie, vous subissez un échec de jet de sauvegarde de mort. Si les dégâts proviennent d'un coup critique, vous subissez deux échecs à la place. Si les dégâts sont égaux ou supérieurs à votre maximum de points de vie, vous mourrez.",
};
