import {
  type FieldValues,
  FormProvider as RHFProvider,
  type UseFormReturn,
} from "react-hook-form";
import type { ReactNode } from "react";
import FormCheck from "./FormCheck";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import FormHelp from "./FormHelp";
import FormInline from "./FormInline";
import FormLabel from "./FormLabel";
import FormSelect from "./FormSelect";
import FormSwitch from "./FormSwitch";
import InputGroup from "./InputGroup";

interface FormProviderProps<V extends FieldValues> {
  props: UseFormReturn<V>;
  children: ReactNode;
}

export function FormProvider<V extends FieldValues>({
  props,
  children,
}: FormProviderProps<V>) {
  return <RHFProvider {...props}>{children}</RHFProvider>;
}

export {
  FormCheck,
  FormInput,
  FormTextarea,
  FormHelp,
  FormInline,
  FormLabel,
  FormSelect,
  FormSwitch,
  InputGroup,
};
