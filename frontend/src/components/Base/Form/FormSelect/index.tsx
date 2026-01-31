import { useContext } from "react";
import { twMerge } from "tailwind-merge";
import { formInlineContext } from "../FormInline";

interface FormSelectProps extends React.ComponentPropsWithoutRef<"select"> {
  formSelectSize?: "sm" | "lg";
}

function FormSelect({ formSelectSize = undefined, ...computedProps }: FormSelectProps) {
  const formInline = useContext(formInlineContext);
  return (
    <select
      {...computedProps}
      className={`bg-size-[20px_auto] ${twMerge([
        "disabled:bg-slate-100 disabled:cursor-not-allowed disabled:dark:bg-darkmode-800/50",
        "[[readonly]]:bg-slate-100 [[readonly]]:cursor-not-allowed [[readonly]]:dark:bg-darkmode-800/50",
        "bg-chevron-black transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-xs rounded-md py-2 px-3 pr-8 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1 focus:ring-offset-transparent focus:z-10 focus:border-primary/40 dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700/50",
        formSelectSize === "sm" && "text-xs py-1.5 pl-2 pr-8",
        formSelectSize === "lg" && "text-lg py-1.5 pl-4 pr-8",
        formInline && "flex-1",
        computedProps.className,
      ])}`}
    >
      {computedProps.children}
    </select>
  );
}

export default FormSelect;
