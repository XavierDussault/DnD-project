import LifestyleText from "@/locales/interfaces/Character/LifestyleText";
import { LifestyleName } from "~dtos/enums/lifestyle-name";

export const LifestyleTextFr: LifestyleText = {
  [LifestyleName.WRETCHED]: "Mendiant",
  [LifestyleName.SQUALID]: "Misérable",
  [LifestyleName.POOR]: "Pauvre",
  [LifestyleName.MODEST]: "Modeste",
  [LifestyleName.CONFORTABLE]: LifestyleName.CONFORTABLE,
  [LifestyleName.WEALTHY]: "Riche",
  [LifestyleName.ARISTOCRATIC]: "Aristocratique",
};
