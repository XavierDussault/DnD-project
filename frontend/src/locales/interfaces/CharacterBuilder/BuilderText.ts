import BuilderHomeText from "./BuilderHomeText";
import BuilderMenuText from "./BuilderMenuText";

export default interface BuilderText {
  characterName: { label: string; default: string };
  previous: string;
  next: string;
  menu: BuilderMenuText;
  home: BuilderHomeText;
}
