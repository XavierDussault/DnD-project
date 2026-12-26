import { DefenseType } from "~dtos/enums/defense-type";

type DefenseTypeText = {
  [key in DefenseType]: string;
};

export default DefenseTypeText;
