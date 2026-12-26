import { Sights } from "./sights.type";

export type Sighted = {
  sight?: Sights;
  sightBonus?: Partial<Sights>;
};
