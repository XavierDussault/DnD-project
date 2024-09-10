import TextTemplate from "@/locales/interfaces/TextTemplate";

export interface ErrorContext {
  error?: keyof TextTemplate["errors"];
  actionHandler?: () => void;
}
