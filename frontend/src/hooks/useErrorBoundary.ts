import TextTemplate from "@/locales/interfaces/TextTemplate";
import axios from "axios";
import { useErrorBoundary as reactErrorBoundary } from "react-error-boundary";

export function useErrorBoundary() {
  const { showBoundary, ...rest } = reactErrorBoundary();
  return {
    showBoundary: (
      error: Error | keyof TextTemplate["errors"],
      actionHandler?: () => void,
    ) => {
      const key = axios.isAxiosError(error)
        ? error.response?.data?.error
        : error;
      showBoundary({
        ...(key ? { error: key } : {}),
        ...(actionHandler ? { actionHandler } : {}),
      });
    },
    ...rest,
  };
}
