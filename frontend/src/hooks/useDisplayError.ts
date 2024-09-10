import axios from "axios";
import { useTranslation } from "react-i18next";
import TextTemplate from "@/locales/interfaces/TextTemplate";
import { toastError } from "@/utils/notification";

function useDisplayError() {
  const { t, i18n } = useTranslation("errors");
  const textResource: TextTemplate = i18n.getDataByLanguage(
    i18n.language,
  ) as TextTemplate;

  const displayError = (error: Error) => {
    const key: string = axios.isAxiosError(error)
      ? error.response?.data?.error
      : error;

    const errorKey = Object.keys(textResource.errors).includes(key)
      ? key
      : "expected";

    toastError(t(`${errorKey}.title`));
  };

  return { displayError };
}

export default useDisplayError;
