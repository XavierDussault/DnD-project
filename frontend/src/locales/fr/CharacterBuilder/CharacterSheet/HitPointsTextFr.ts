import HitPointsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/HitPointsText ";
import { ActionTextFr } from "../../ActionTextFr";
import { DeathSavingThrowsRulesTextFr } from "./DeathSavingThrowsRulesTextFr";

export const HitPointsTextFr: HitPointsText = {
  dead: "Mort",
  hitPoints: "Points de vie",
  heal: "Soigner",
  damage: "Endommager",
  current: "Courant",
  temporary: "Temp",
  max: "Max",
  deathSaves: "Sauvegardes de mort",
  success: "Succès",
  failure: "Échec",
  hitPointsManagement: "Gestion des PVs",
  maxHpModifier: "Modificateur de PV max",
  overrideMaxHp: "Remplacer les PVs max",
  healing: "Soins",
  newHp: "Nouveaux PV",
  newTemp: "Nouveaux Temp",
  applyChanges: "Appliquer",
  cancel: ActionTextFr.cancel,
  restoreLife: "Restaurer la vie",
  restoreLifeWithFullHP: "Restaurer la vie avec PV max",
  restoreLifeWith1HP: "Restaurer la vie avec 1 PV",
  deathSavingThrowsRules: DeathSavingThrowsRulesTextFr,
};
