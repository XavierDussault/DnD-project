import { Condition } from "~dtos/enums/conditions";

type ConditionText = {
  [key in Condition]: string;
};

export default ConditionText;
