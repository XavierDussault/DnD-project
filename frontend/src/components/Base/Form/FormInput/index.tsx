// ...existing code...
import { forwardRef, useContext } from "react";
import type { RegisterOptions } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import { useFormContext } from "../../../../hooks/useFormContext";
import { formInlineContext } from "../FormInline";
import { inputGroupContext } from "../InputGroup";

interface FormInputProps extends React.ComponentPropsWithoutRef<"input"> {
  formInputSize?: "sm" | "lg";
  rounded?: boolean;
  name: string;
  rules?: RegisterOptions;
  type?: string;
}

const toIntegerOrUndefined = (value: unknown) => {
  if (value === "" || value === null || value === undefined) {
    return undefined;
  }

  const parsed =
    typeof value === "number"
      ? value
      : Number.parseInt(String(value).trim(), 10);

  return Number.isNaN(parsed) ? undefined : parsed;
};

const FormInput = forwardRef((props: FormInputProps, _ref) => {
  const formInline = useContext(formInlineContext);
  const inputGroup = useContext(inputGroupContext);
  const {
    register,
    formState: { errors },
    setValue,
  } = useFormContext();
  const {
    formInputSize,
    rounded,
    type,
    className,
    onBlur,
    onChange,
    ...computedProps
  } = props;

  const registration = register(props.name, {
    ...props.rules,
    setValueAs:
      type === "number" ? (v) => toIntegerOrUndefined(v) : undefined,
  });

  const getMinMaxValues = () => {
    const min =
      computedProps.min === undefined ? undefined : Number(computedProps.min);
    const max =
      computedProps.max === undefined ? undefined : Number(computedProps.max);

    return { min, max };
  };

  const callFinalBlur = (ev: React.FocusEvent<HTMLInputElement>) => {
    if (registration && typeof (registration).onBlur === "function") {
      (registration).onBlur(ev);
    }
    if (onBlur) {
      onBlur(ev);
    }
  };

  const handleNumberInputLimits = (e: React.SyntheticEvent<HTMLInputElement>) => {
    if (type !== "number") {
      return;
    }

    const parsed = toIntegerOrUndefined(e.currentTarget.value);
    if (parsed === undefined) {
      return;
    }

    const { min, max } = getMinMaxValues();

    let clamped = parsed;
    if (min !== undefined && clamped < min) {
      clamped = min;
    }
    if (max !== undefined && clamped > max) {
      clamped = max;
    }

    if (clamped === parsed) {
      return;
    }

    e.currentTarget.value = String(clamped);
    setValue(props.name, clamped, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    try {
      handleNumberInputLimits(e);
    } finally {
      callFinalBlur(e);
    }
  };

  const callFinalChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (registration && typeof (registration).onChange === "function") {
      (registration).onChange(ev);
    }
    if (onChange) {
      onChange(ev);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type !== "number") {
      callFinalChange(e);
      return;
    }

    try{
      handleNumberInputLimits(e)
    }
    finally{
          callFinalChange(e);

    }
  };

  return (
    <input
      {...registration}
      id={props.name}
      aria-invalid={(errors)[props.name] ? "true" : "false"}
      className={twMerge([
        "disabled:bg-slate-100 disabled:cursor-not-allowed dark:disabled:bg-darkmode-800/50 dark:disabled:border-transparent",
        "[[readonly]]:bg-slate-100 [[readonly]]:cursor-not-allowed [[readonly]]:dark:bg-darkmode-800/50 [[readonly]]:dark:border-transparent",
        "transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-xs rounded-md placeholder:text-slate-400/90 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1 focus:ring-offset-transparent focus:z-10 focus:border-primary/40 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700/50 dark:placeholder:text-slate-500/80",
        formInputSize === "sm" && "text-xs py-1.5 px-2",
        type === "number" && "text-sm py-1.5 px-2.5",
        formInputSize === "lg" && "text-lg py-1.5 px-4",
        rounded && "rounded-full",
        formInline && "flex-1",
        inputGroup &&
          "rounded-none not-first:border-l-transparent first:rounded-l last:rounded-r z-10",
        className,
      ])}
      onBlur={handleBlur}
      onChange={handleChange}
      {...computedProps}
    />
  );
});

export default FormInput;
