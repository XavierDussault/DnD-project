import TextTemplate from "../interfaces/TextTemplate";
import { BackendErrorsFr } from "./BackendErrorsFr";
import { AccountTextFr } from "./Account/AccountTextFr";
import { MenuTextFr } from "./MenuTextFr";
import { LoginTextFr } from "./LoginTextFr";
import { ModalsTextFr } from "./Modals/ModalsTextFr";
import { MemberTextFr } from "./Member/MemberTextFr";
import { FormsTextFr } from "./FormsTextFr";
import { OnboardingTextFr } from "./Onboarding/OnboardingTextFr";

const fr: TextTemplate = {
  menu: MenuTextFr,
  login: LoginTextFr,
  accounts: AccountTextFr,
  characters: MemberTextFr,
  onboarding: OnboardingTextFr,
  errors: BackendErrorsFr,
  modals: ModalsTextFr,
  forms: FormsTextFr,
};

export default fr;
