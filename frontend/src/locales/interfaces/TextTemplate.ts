import { ResourceLanguage } from "i18next";
import AccountText from "./Account/AccountText";
import LoginText from "./LoginText";
import CharacterText from "./Character/CharacterText";
import MenuText from "./MenuText";
import BackendErrorsText from "./BackendErrorsText";
import ModalsText from "./Modals/ModalsText";
import FormsText from "./FormsText";
import BuilderText from "./CharacterBuilder/BuilderText";

export default interface TextTemplate extends ResourceLanguage {
  menu: MenuText;
  login: LoginText;
  characters: CharacterText;
  characterBuilder: BuilderText;
  accounts: AccountText;
  errors: BackendErrorsText;
  modals: ModalsText;
  forms: FormsText;
}
