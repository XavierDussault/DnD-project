import "@/assets/css/vendors/litepicker.css";
import { createRef, forwardRef, useContext, useEffect, useRef } from "react";
import LitepickerJs from "litepicker";
import { ILPConfiguration } from "litepicker/dist/types/interfaces";
import { twMerge } from "tailwind-merge";
import { init, reInit } from "./litepicker";
import { formInlineContext } from "@/components/Base/Form/FormInline";
import { inputGroupContext } from "@/components/Base/Form/InputGroup";
import { useFormContext } from "react-hook-form";

type FormInputRef = React.ComponentPropsWithRef<"input">["ref"];

interface FormInputProps extends React.ComponentPropsWithoutRef<"input"> {
  name?: string;
  formInputSize?: "sm" | "lg";
  rounded?: boolean;
}

const LitepickerInput = forwardRef(
  (props: FormInputProps, ref: FormInputRef) => {
    const { formInputSize, rounded, className, ...computedProps } = props;
    const formInline = useContext(formInlineContext);
    const inputGroup = useContext(inputGroupContext);
    const { register } = useFormContext();

    return (
      <input
        {...register(props?.name ?? "")}
        ref={ref}
        className={twMerge([
          "disabled:bg-slate-100 disabled:cursor-not-allowed dark:disabled:bg-darkmode-800/50 dark:disabled:border-transparent",
          "[[readonly]]:bg-slate-100 [[readonly]]:cursor-not-allowed [[readonly]]:dark:bg-darkmode-800/50 [[readonly]]:dark:border-transparent",
          "transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-xs rounded-md placeholder:text-slate-400/90 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1 focus:ring-offset-transparent focus:z-10 focus:border-primary/40 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700/50 dark:placeholder:text-slate-500/80",
          props.formInputSize === "sm" && "text-xs py-1.5 px-2",
          props.formInputSize === "lg" && "text-lg py-1.5 px-4",
          props.rounded && "rounded-full",
          formInline && "flex-1",
          inputGroup &&
            "rounded-none not-first:border-l-transparent first:rounded-l last:rounded-r z-10",
          className,
        ])}
        {...computedProps}
      />
    );
  },
);

export interface LitepickerElement extends HTMLInputElement {
  litePickerInstance: LitepickerJs;
}

type LitepickerConfig = Partial<ILPConfiguration>;

export interface LitepickerProps
  extends React.PropsWithChildren,
    Omit<React.ComponentPropsWithoutRef<"input">, "onChange"> {
  options: {
    format?: string | undefined;
  } & LitepickerConfig;
  onChange: (e: {
    target: {
      value: string;
    };
  }) => void;
  value: string;
  getRef: (el: LitepickerElement) => void;
  readonly className?: string;
}

function Litepicker(props: LitepickerProps) {
  const initialRender = useRef(true);
  const litepickerRef = createRef<LitepickerElement>();
  const tempValue = useRef(props.value);

  useEffect(() => {
    if (litepickerRef.current) {
      props.getRef(litepickerRef.current);
    }

    if (initialRender.current) {
      if (litepickerRef.current !== null) {
        init(litepickerRef.current, props);
      }
      initialRender.current = false;
    } else if (
      tempValue.current !== props.value &&
      litepickerRef.current !== null
    ) {
      reInit(litepickerRef.current, props);
    }

    tempValue.current = props.value.toString();
  }, [props.value]);

  const { options, value, onChange, getRef, ...computedProps } = props;

  return (
    <LitepickerInput
      ref={litepickerRef}
      type="text"
      value={value}
      onChange={(e) => {
        if (onChange) {
          onChange(e);
        }
      }}
      {...computedProps}
    />
  );
}

Litepicker.defaultProps = {
  options: {},
  value: "",
  name: "",
  onChange: () => {},
  getRef: () => {},
};

export default Litepicker;
