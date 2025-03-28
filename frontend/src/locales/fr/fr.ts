import TextTemplate from "../interfaces/TextTemplate";
import { BackendErrorsFr } from "./BackendErrorsFr";
import { AccountTextFr } from "./Account/AccountTextFr";
import { MenuTextFr } from "./MenuTextFr";
import { LoginTextFr } from "./LoginTextFr";
import { ModalsTextFr } from "./Modals/ModalsTextFr";
import { CharacterTextFr } from "./Character/CharacterTextFr";
import { FormsTextFr } from "./FormsTextFr";
import { BuilderTextFr } from "./CharacterBuilder/BuilderTextFr";

const fr: TextTemplate = {
  menu: MenuTextFr,
  login: LoginTextFr,
  accounts: AccountTextFr,
  characters: CharacterTextFr,
  characterBuilder: BuilderTextFr,
  errors: BackendErrorsFr,
  modals: ModalsTextFr,
  forms: FormsTextFr,
};

export default fr;
