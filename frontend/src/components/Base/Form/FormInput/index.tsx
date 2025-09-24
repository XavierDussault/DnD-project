import { forwardRef, useContext } from "react";
import { twMerge } from "tailwind-merge";
import type { RegisterOptions } from "react-hook-form";
import { formInlineContext } from "../FormInline";
import { inputGroupContext } from "../InputGroup";
import { useFormContext } from "../../../../hooks/useFormContext";

interface FormInputProps extends React.ComponentPropsWithoutRef<"input"> {
  formInputSize?: "sm" | "lg";
  rounded?: boolean;
  name: string;
  rules?: RegisterOptions;
  type?: string;
}

const FormInput = forwardRef((props: FormInputProps) => {
  const formInline = useContext(formInlineContext);
  const inputGroup = useContext(inputGroupContext);
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const { formInputSize, rounded, type, ...computedProps } = props;

  return (
    <input
      {...register(props.name, {
        ...props.rules,
        setValueAs:
          type === "number"
            ? (v) => (v === "" ? undefined : parseInt(v, 10))
            : undefined,
      })}
      id={props.name}
      aria-invalid={errors[props.name] ? "true" : "false"}
      className={twMerge([
        "disabled:bg-slate-100 disabled:cursor-not-allowed dark:disabled:bg-darkmode-800/50 dark:disabled:border-transparent",
        "[&[readonly]]:bg-slate-100 [&[readonly]]:cursor-not-allowed [&[readonly]]:dark:bg-darkmode-800/50 [&[readonly]]:dark:border-transparent",
        "transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-sm rounded-md placeholder:text-slate-400/90 focus:ring-4 focus:ring-primary focus:ring-opacity-20 focus:border-primary focus:border-opacity-40 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700 dark:focus:ring-opacity-50 dark:placeholder:text-slate-500/80",
        props.formInputSize === "sm" && "text-xs py-1.5 px-2",
        props.type === "number" && "text-sm py-1.5 px-2.5",
        props.formInputSize === "lg" && "text-lg py-1.5 px-4",
        props.rounded && "rounded-full",
        formInline && "flex-1",
        inputGroup &&
          "rounded-none [&:not(:first-child)]:border-l-transparent first:rounded-l last:rounded-r z-10",
        props.className,
      ])}
      {...computedProps}
    />
  );
});

export default FormInput;
