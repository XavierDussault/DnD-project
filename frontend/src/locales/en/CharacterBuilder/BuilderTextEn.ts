import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderHomeTextEn } from "./BuilderHomeTextEn";
import { BuilderMenuTextEn } from "./BuilderMenuTextEn";

export const BuilderTextEn: BuilderText = {
  characterName: {
    label: "Character's Name",
    default: "{{userName}}'s Character",
  },
  previous: "Prev",
  next: "Next",
  menu: BuilderMenuTextEn,
  home: BuilderHomeTextEn,
};
