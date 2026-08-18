import HunterFeatsText from "@/locales/interfaces/Character/HunterFeatsText";
import { DefensiveTacticsName } from "~dtos/enums/defensive-tactics";
import { HuntersPreyName } from "~dtos/enums/hunters-prey";
import { MultiAttackName } from "~dtos/enums/multiattack";
import { SuperiorHunterDefenseName } from "~dtos/enums/superior-hunter-defense";

export const HunterFeatsTextFr: HunterFeatsText = {
  [HuntersPreyName.COLLOSSUS_SLAYER]: "Tueur de colosses",
  [HuntersPreyName.GIANT_KILLER]: "Tueur de géants",
  [HuntersPreyName.HORDE_BREAKER]: "Briseur de hordes",
  [DefensiveTacticsName.ESCAPE_THE_HORDE]: "Échapper à la horde",
  [DefensiveTacticsName.MULTIATTACK_DEFENSE]:
    "Défense contre les attaques multiples",
  [DefensiveTacticsName.STEEL_WILL]: "Moral d'acier",
  [MultiAttackName.VOLLEY]: "Salve",
  [MultiAttackName.WHIRLWIND_ATTACK]: "Attaque tourbillonnante",
  [SuperiorHunterDefenseName.EVASION]: "Dérobade",
  [SuperiorHunterDefenseName.STAND_AGAINST_THE_TIDE]: "Retour de bâton",
  [SuperiorHunterDefenseName.UNCANNY_DODGE]: "Esquive instinctive",
};
