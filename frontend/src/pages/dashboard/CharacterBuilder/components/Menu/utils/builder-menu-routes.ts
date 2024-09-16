import i18next from "i18next";

const BUILDER_MENU_TRANSLATION_PATH = "characterBuilder:menu";

export const BUILDER_ROUTES = [
  "home",
  "className",
  "background",
  "species",
  "ability-scores",
  "equipment",
  "next",
];

interface BuilderPageRoutes {
  form: string;
  help: string;
  tabName: string;
}

export const getBuilderMenuRoutes = (lng: string) =>
  BUILDER_ROUTES.map(
    (route): BuilderPageRoutes => ({
      form: `${route}-manage`,
      help: `${route}-help`,
      tabName: i18next.t(`${BUILDER_MENU_TRANSLATION_PATH}.${route}`, { lng }),
    })
  );
