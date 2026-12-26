import { FeatName } from "~dtos/enums/feat-name";

export interface UpdateFeatRequest {
  featName: FeatName;
  action: "add" | "remove";
}
