import TextTemplate from "../interfaces/TextTemplate";
import { BackendErrorsEn } from "./BackendErrorsEn";
import { MenuTextEn } from "./MenuTextEn";
import { LoginTextEn } from "./LoginTextEn";
import { ModalsTextEn } from "./Modals/ModalsTextEn";
import { CharacterTextEn } from "./Character/CharacterTextEn";
import { FormsTextEn } from "./FormsTextEn";
import { BuilderTextEn } from "./CharacterBuilder/BuilderTextEn";
import { OnboardingTextEn } from "./Onboarding/OnboardingTextEn";

const en: TextTemplate = {
  menu: MenuTextEn,
  login: LoginTextEn,
  characters: CharacterTextEn,
  characterBuilder: BuilderTextEn,
  onboarding: OnboardingTextEn,
  errors: BackendErrorsEn,
  modals: ModalsTextEn,
  forms: FormsTextEn,
};

export default en;
