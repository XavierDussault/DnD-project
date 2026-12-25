import i18next, { BackendModule } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import TextTemplate from "../locales/interfaces/TextTemplate";

const LANGUAGE_LOADERS: Record<
  string,
  () => Promise<{ default: TextTemplate }>
> = {
  en: () => import("../locales/en/en"),
  fr: () => import("../locales/fr/fr"),
};

const lazyLocales: BackendModule = {
  type: "backend",
  init: () => {},
  read: (language, namespace, callback) => {
    const load = LANGUAGE_LOADERS[language];

    if (!load) {
      callback(new Error(`Unsupported language: ${language}`), false);
      return;
    }

    load().then(
      ({ default: texts }) => callback(null, texts[namespace]),
      (error: Error) => callback(error, false),
    );
  },
};

export const translatorReady = i18next
  .use(lazyLocales)
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    // French texts are complete (enforced by TextTemplate), so French users
    // don't need to download the English ones.
    fallbackLng: { fr: [], default: ["en"] },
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
  });

export default i18next;
