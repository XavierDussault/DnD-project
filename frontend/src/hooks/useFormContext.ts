import {
  useFormContext as useReactFormContext,
  type FieldValues,
} from "react-hook-form";

export function useFormContext<V extends FieldValues>() {
  const context = useReactFormContext<V>();

  if (!context) {
    throw new Error("Form context not provided");
  }
  return context;
}
