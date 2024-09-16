import TextTemplate from "../interfaces/TextTemplate";
import { BackendErrorsEn } from "./BackendErrorsEn";
import { AccountTextEn } from "./Account/AccountTextEn";
import { MenuTextEn } from "./MenuTextEn";
import { LoginTextEn } from "./LoginTextEn";
import { ModalsTextEn } from "./Modals/ModalsTextEn";
import { CharacterTextEn } from "./Character/CharacterTextEn";
import { FormsTextEn } from "./FormsTextEn";
import { OnboardingTextEn } from "./Onboarding/OnboardingTextEn";
import { BuilderTextEn } from "./CharacterBuilder/BuilderTextEn";

const en: TextTemplate = {
  menu: MenuTextEn,
  login: LoginTextEn,
  accounts: AccountTextEn,
  characters: CharacterTextEn,
  characterBuilder: BuilderTextEn,
  onboarding: OnboardingTextEn,
  errors: BackendErrorsEn,
  modals: ModalsTextEn,
  forms: FormsTextEn,
};

export default en;
