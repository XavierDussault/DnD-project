import { Condition } from "~dtos/enums/conditions";

type ConditionEntries = {
  [K in Condition]: {
    conditionEffects: string;
  };
};

export default ConditionEntries;
