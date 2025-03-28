import { LanguageName } from "~dtos/enums/languages/language-name";

type LanguageText = {
  [key in LanguageName]: string;
};

export default LanguageText;
