import TextTemplate from "../interfaces/TextTemplate";
import { BackendErrorsEn } from "./BackendErrorsEn";
import { AccountTextEn } from "./Account/AccountTextEn";
import { MenuTextEn } from "./MenuTextEn";
import { LoginTextEn } from "./LoginTextEn";
import { ModalsTextEn } from "./Modals/ModalsTextEn";
import { MemberTextEn } from "./Member/MemberTextEn";
import { FormsTextEn } from "./FormsTextEn";
import { OnboardingTextEn } from "./Onboarding/OnboardingTextEn";

const en: TextTemplate = {
  menu: MenuTextEn,
  login: LoginTextEn,
  accounts: AccountTextEn,
  characters: MemberTextEn,
  onboarding: OnboardingTextEn,
  errors: BackendErrorsEn,
  modals: ModalsTextEn,
  forms: FormsTextEn,
};

export default en;
