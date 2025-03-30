import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "../locales/en/en";
import fr from "../locales/fr/fr";

const translator = i18next
  .use(initReactI18next)
  .use(LanguageDetector)
  .init(
    {
      resources: { en, fr },
      fallbackLng: "en",
      supportedLngs: ["fr", "en"],
      load: "currentOnly",
      returnObjects: true,
      ns: [
        "login",
        "menu",
        "characters",
        "characterBuilder",
        "onboarding",
        "errors",
        "modals",
        "forms",
      ],
    },
    (_, __) => ({}),
  );

export default translator;
