import TextTemplate from "../interfaces/TextTemplate";
import { BackendErrorsFr } from "./BackendErrorsFr";
import { MenuTextFr } from "./MenuTextFr";
import { LoginTextFr } from "./LoginTextFr";
import { ModalsTextFr } from "./Modals/ModalsTextFr";
import { CharacterTextFr } from "./Character/CharacterTextFr";
import { FormsTextFr } from "./FormsTextFr";
import { BuilderTextFr } from "./CharacterBuilder/BuilderTextFr";
import { OnboardingTextFr } from "./Onboarding/OnboardingTextFr";

const fr: TextTemplate = {
  menu: MenuTextFr,
  login: LoginTextFr,
  characters: CharacterTextFr,
  characterBuilder: BuilderTextFr,
  onboarding: OnboardingTextFr,
  errors: BackendErrorsFr,
  modals: ModalsTextFr,
  forms: FormsTextFr,
};

export default fr;
