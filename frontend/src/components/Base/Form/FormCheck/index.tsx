import type { RegisterOptions } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import { useFormContext } from "@/hooks/useFormContext";

export type FormCheckProps = React.PropsWithChildren &
  React.ComponentPropsWithoutRef<"div">;

function FormCheck(props: FormCheckProps) {
  return (
    <div {...props} className={twMerge(["flex items-center", props.className])}>
      {props.children}
    </div>
  );
}

export type LabelProps = React.PropsWithChildren &
  React.ComponentPropsWithoutRef<"label">;

FormCheck.Label = function (props: LabelProps) {
  return (
    <label
      {...props}
      className={twMerge(["cursor-pointer ml-2", props.className])}
    >
      {props.children}
    </label>
  );
};

interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  type: "radio" | "checkbox";
  name: string;
  rules?: RegisterOptions;
}

FormCheck.Input = function (props: InputProps) {
  const { register } = useFormContext();

  const customRegister = (
    name: string,
    options: RegisterOptions | undefined
  ) => {
    const { ref, ...field } = register(name, options);

    const setRef = (arg: unknown) => {
      setTimeout(() => ref(arg));
    };

    const customRef = (...args: unknown[]) => {
      args.forEach((arg) => setRef(arg));
    };

    return { ...field, ref: customRef };
  };

  return (
    <input
      {...customRegister(props.name, props.rules)}
      {...props}
      className={twMerge([
        // Default
        "transition-all duration-100 ease-in-out",

        // Input type radio
        props.type == "radio" &&
          "shadow-sm border-slate-300/80 cursor-pointer focus:ring-4 focus:ring-offset-0 focus:ring-primary focus:ring-opacity-20 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700 dark:focus:ring-opacity-50",

        // Input type checkbox
        props.type == "checkbox" &&
          "shadow-sm border-slate-300/80 cursor-pointer rounded focus:ring-4 focus:ring-offset-0 focus:ring-theme-1  focus:ring-opacity-20 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700 dark:focus:ring-opacity-50",
        "[&[type='checkbox']]:bg-[#C7CDD1]/60 [&[type='checkbox']]:border-[#C7CDD1]-1/50 [&[type='checkbox']]:border-opacity-10",
        ,
        // On checked
        "[&[type='radio']]:checked:bg-theme-1/60 [&[type='radio']]:checked:border-theme-1/50 [&[type='radio']]:checked:border-opacity-10",
        "[&[type='radio']]:checked:bg-theme-1/60 [&[type='radio']]:checked:border-theme-1/50 [&[type='radio']]:checked:border-opacity-10",
        "[&[type='checkbox']]:checked:bg-theme-1/60 [&[type='checkbox']]:checked:border-theme-1/50 [&[type='checkbox']]:checked:border-opacity-10",

        // On checked and not disabled
        "[&:disabled:not(:checked)]:bg-slate-100 [&:disabled:not(:checked)]:cursor-not-allowed [&:disabled:not(:checked)]:dark:bg-darkmode-800/50",

        // On checked and disabled
        "[&:disabled:checked]:opacity-70 [&:disabled:checked]:cursor-not-allowed [&:disabled:checked]:dark:bg-darkmode-800/50",
        props.className,
      ])}
    />
  );
};

export default FormCheck;
