import { SightType } from "~dtos/enums/sight-type";

export type Sights = {
  [key in SightType]: number;
};
