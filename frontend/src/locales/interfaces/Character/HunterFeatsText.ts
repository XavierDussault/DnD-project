import { HuntersPreyName } from "~dtos/enums/hunters-prey";
import { DefensiveTacticsName } from "~dtos/enums/defensive-tactics";
import { MultiAttackName } from "~dtos/enums/multiattack";
import { SuperiorHunterDefenseName } from "~dtos/enums/superior-hunter-defense";

type HunterFeatsText = {
  [key in
    | HuntersPreyName
    | DefensiveTacticsName
    | MultiAttackName
    | SuperiorHunterDefenseName]: string;
};

export default HunterFeatsText;
