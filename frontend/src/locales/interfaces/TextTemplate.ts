import { ResourceLanguage } from "i18next";
import AccountText from "./Account/AccountText";
import LoginText from "./LoginText";
import MemberText from "./Member/MemberText";
import MenuText from "./MenuText";
import BackendErrorsText from "./BackendErrorsText";
import ModalsText from "./Modals/ModalsText";
import FormsText from "./FormsText";
import OnboardingText from "./Onboarding/OnboardingText";

export default interface TextTemplate extends ResourceLanguage {
  menu: MenuText;
  login: LoginText;
  characters: MemberText;
  accounts: AccountText;
  onboarding: OnboardingText;
  errors: BackendErrorsText;
  modals: ModalsText;
  forms: FormsText;
}
