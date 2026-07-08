import { SightType } from "~dtos/enums/sight-type";

type SightTypeText = {
  [key in SightType]: string;
};

export default SightTypeText;
