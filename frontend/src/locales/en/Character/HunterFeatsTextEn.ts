import HunterFeatsText from "@/locales/interfaces/Character/HunterFeatsText";
import { DefensiveTacticsName } from "~dtos/enums/defensive-tactics";
import { HuntersPreyName } from "~dtos/enums/hunters-prey";
import { MultiAttackName } from "~dtos/enums/multiattack";
import { SuperiorHunterDefenseName } from "~dtos/enums/superior-hunter-defense";

export const HunterFeatsTextEn: HunterFeatsText = {
  [HuntersPreyName.COLLOSSUS_SLAYER]: HuntersPreyName.COLLOSSUS_SLAYER,
  [HuntersPreyName.GIANT_KILLER]: HuntersPreyName.GIANT_KILLER,
  [HuntersPreyName.HORDE_BREAKER]: HuntersPreyName.HORDE_BREAKER,
  [DefensiveTacticsName.ESCAPE_THE_HORDE]:
    DefensiveTacticsName.ESCAPE_THE_HORDE,
  [DefensiveTacticsName.MULTIATTACK_DEFENSE]:
    DefensiveTacticsName.MULTIATTACK_DEFENSE,
  [DefensiveTacticsName.STEEL_WILL]: DefensiveTacticsName.STEEL_WILL,
  [MultiAttackName.VOLLEY]: MultiAttackName.VOLLEY,
  [MultiAttackName.WHIRLWIND_ATTACK]: MultiAttackName.WHIRLWIND_ATTACK,
  [SuperiorHunterDefenseName.EVASION]: SuperiorHunterDefenseName.EVASION,
  [SuperiorHunterDefenseName.STAND_AGAINST_THE_TIDE]:
    SuperiorHunterDefenseName.STAND_AGAINST_THE_TIDE,
  [SuperiorHunterDefenseName.UNCANNY_DODGE]:
    SuperiorHunterDefenseName.UNCANNY_DODGE,
};
