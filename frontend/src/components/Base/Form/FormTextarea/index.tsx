import { useFormContext } from "@/hooks/useFormContext";
import { forwardRef, useContext, useEffect, useRef } from "react";
import { RegisterOptions } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import { formInlineContext } from "../FormInline";
import { inputGroupContext } from "../InputGroup";

interface FormTextareaProps extends React.ComponentPropsWithoutRef<"textarea"> {
  formTextareaSize?: "sm" | "lg";
  rounded?: boolean;
  name: string;
  rules?: RegisterOptions;
}

const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  (props, ref) => {
    const formInline = useContext(formInlineContext);
    const inputGroup = useContext(inputGroupContext);
    const { register } = useFormContext();
    const { formTextareaSize, rounded, ...computedProps } = props;

    const innerRef = useRef<HTMLTextAreaElement | null>(null);

    const resize = () => {
      const textarea = innerRef.current;
      if (textarea) {
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    };

    useEffect(() => {
      resize();
    }, [props.value]);

    return (
      <textarea
        id={props.name}
        {...register(props.name, props.rules)}
        {...computedProps}
        ref={(el) => {
          innerRef.current = el;

          if (typeof ref === "function") {
            ref(el);
          } else if (ref) {
            try {
              (
                ref as React.MutableRefObject<HTMLTextAreaElement | null>
              ).current = el;
            } catch {}
          }

          if (el) {
            el.style.height = `${el.scrollHeight}px`;
          }
        }}
        className={twMerge([
          "disabled:bg-slate-100 disabled:cursor-not-allowed dark:disabled:bg-darkmode-800/50 dark:disabled:border-transparent",
          "[[readonly]]:bg-slate-100 [[readonly]]:cursor-not-allowed [[readonly]]:dark:bg-darkmode-800/50 [[readonly]]:dark:border-transparent",
          "h-auto resize-none overflow-y-hidden transition duration-200 ease-in-out w-full text-sm leading-4.5 border-slate-300/60 shadow-xs rounded-md placeholder:text-slate-400/90 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1 focus:ring-offset-transparent focus:z-10 focus:border-primary/40 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700/50 dark:placeholder:text-slate-500/80",
          props.formTextareaSize === "sm" && "text-xs py-1.5 px-2",
          props.formTextareaSize === "lg" && "text-lg py-1.5 px-4",
          props.rounded && "rounded-full",
          formInline && "flex-1",
          inputGroup &&
            "rounded-none not-first:border-l-transparent first:rounded-l last:rounded-r z-10",
          props.className,
        ])}
      />
    );
  },
);

export default FormTextarea;
