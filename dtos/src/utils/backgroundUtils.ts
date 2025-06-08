import { BACKGROUNDS } from "~dtos/constants/background/background";
import { BackgroundName } from "~dtos/enums/background/background-name";

export function findReferenceBackground(backgroundName: BackgroundName) {
  return BACKGROUNDS.find((background) => background.name === backgroundName);
}
