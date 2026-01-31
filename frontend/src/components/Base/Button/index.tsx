import { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

type Variant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "pending"
  | "danger"
  | "dark"
  | "outline-primary"
  | "outline-secondary"
  | "outline-success"
  | "outline-warning"
  | "outline-pending"
  | "outline-danger"
  | "outline-dark"
  | "soft-primary"
  | "soft-secondary"
  | "soft-success"
  | "soft-warning"
  | "soft-pending"
  | "soft-danger"
  | "soft-dark"
  | "facebook"
  | "twitter"
  | "instagram"
  | "linkedin";

type Size = "sm" | "lg";

type ButtonProps<C extends React.ElementType> = PolymorphicComponentPropWithRef<
  C,
  {
    as?: C extends string ? "button" | "a" : C;
    variant?: Variant;
    elevated?: boolean;
    size?: Size;
    rounded?: boolean;
  }
>;

type ButtonComponent = <C extends React.ElementType = "button">(
  props: ButtonProps<C>,
) => React.ReactElement | null | React.ReactNode;

const Button: ButtonComponent = forwardRef(
  <C extends React.ElementType>(
    {
      as,
      size,
      variant,
      elevated,
      rounded,
      children,
      ...props
    }: ButtonProps<C>,
    ref?: PolymorphicRef<C>,
  ) => {
    const Component = as ?? "button";

    // General Styles
    const generalStyles = [
      "transition duration-200 border shadow-xs inline-flex items-center justify-center py-2 px-3 rounded-md font-medium cursor-pointer",
      "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1 focus:ring-offset-transparent focus:z-10",
      "focus-visible:outline-hidden",
      "dark:focus:ring-slate-700/50",
      "[&:not(button)]:text-center",
      "disabled:opacity-70 disabled:cursor-not-allowed",
    ];

    // Sizes
    const small = ["text-xs py-1.5 px-2"];
    const large = ["text-lg py-1.5 px-4"];

    // Main Colors
    const primary = [
      "bg-primary border-primary text-white dark:border-primary",
      "[&:hover:not(:disabled)]:bg-primary/90 [&:hover:not(:disabled)]:border-primary/90",
    ];
    const secondary = [
      "bg-secondary/70 border-secondary/70 text-slate-500",
      "dark:border-darkmode-400 dark:bg-darkmode-400 dark:text-slate-300",
      "[&:hover:not(:disabled)]:bg-slate-100 [&:hover:not(:disabled)]:border-slate-100",
      "[&:hover:not(:disabled)]:dark:border-darkmode-300/80 [&:hover:not(:disabled)]:dark:bg-darkmode-300/80",
    ];
    const success = [
      "bg-success border-success text-slate-900",
      "dark:border-success",
      "[&:hover:not(:disabled)]:bg-success/90 [&:hover:not(:disabled)]:border-success/90",
    ];
    const warning = [
      "bg-warning border-warning text-slate-900",
      "dark:border-warning",
      "[&:hover:not(:disabled)]:bg-warning/90 [&:hover:not(:disabled)]:border-warning/90",
    ];
    const pending = [
      "bg-pending border-pending text-white",
      "dark:border-pending",
      "[&:hover:not(:disabled)]:bg-pending/90 [&:hover:not(:disabled)]:border-pending/90",
    ];
    const danger = [
      "bg-danger border-danger text-white",
      "dark:border-danger",
      "[&:hover:not(:disabled)]:bg-danger/90 [&:hover:not(:disabled)]:border-danger/90",
    ];
    const dark = [
      "bg-dark border-dark text-white",
      "dark:bg-darkmode-800 dark:border-transparent dark:text-slate-300",
      "[&:hover:not(:disabled)]:bg-dark/90 [&:hover:not(:disabled)]:border-dark/90",
      "[&:hover:not(:disabled)]:dark:bg-darkmode-800/70",
    ];

    // Social Media
    const facebook = [
      "bg-[#3b5998] border-[#3b5998] text-white dark:border-[#3b5998]",
      "[&:hover:not(:disabled)]:bg-[#3b5998]/90 [&:hover:not(:disabled)]:border-[#3b5998]/90",
    ];
    const twitter = [
      "bg-[#4ab3f4] border-[#4ab3f4] text-white dark:border-[#4ab3f4]",
      "[&:hover:not(:disabled)]:bg-[#4ab3f4]/90 [&:hover:not(:disabled)]:border-[#4ab3f4]/90",
    ];
    const instagram = [
      "bg-[#517fa4] border-[#517fa4] text-white dark:border-[#517fa4]",
      "[&:hover:not(:disabled)]:bg-[#517fa4]/90 [&:hover:not(:disabled)]:border-[#517fa4]/90",
    ];
    const linkedin = [
      "bg-[#0077b5] border-[#0077b5] text-white dark:border-[#0077b5]",
      "[&:hover:not(:disabled)]:bg-[#0077b5]/90 [&:hover:not(:disabled)]:border-[#0077b5]/90",
    ];

    // Outline
    const outlinePrimary = [
      "border-primary text-primary",
      "dark:border-primary",
      "[&:hover:not(:disabled)]:bg-primary/10",
    ];
    const outlineSecondary = [
      "border-secondary text-slate-500",
      "dark:border-darkmode-100/40 dark:text-slate-300",
      "[&:hover:not(:disabled)]:bg-secondary/20",
      "[&:hover:not(:disabled)]:dark:bg-darkmode-100/10",
    ];
    const outlineSuccess = [
      "border-success text-success",
      "dark:border-success",
      "[&:hover:not(:disabled)]:bg-success/10",
    ];
    const outlineWarning = [
      "border-warning text-warning",
      "dark:border-warning",
      "[&:hover:not(:disabled)]:bg-warning/10",
    ];
    const outlinePending = [
      "border-pending text-pending",
      "dark:border-pending",
      "[&:hover:not(:disabled)]:bg-pending/10",
    ];
    const outlineDanger = [
      "border-danger text-danger",
      "dark:border-danger",
      "[&:hover:not(:disabled)]:bg-danger/10",
    ];
    const outlineDark = [
      "border-dark text-dark",
      "dark:border-darkmode-800 dark:text-slate-300",
      "[&:hover:not(:disabled)]:bg-darkmode-800/30",
    ];

    // Soft Color
    const softPrimary = [
      "bg-primary/20 border-primary/5 text-primary",
      "dark:bg-primary/20 dark:border-primary",
      "[&:hover:not(:disabled)]:bg-primary/10 [&:hover:not(:disabled)]:border-primary/10",
      "[&:hover:not(:disabled)]:dark:border-primary/60",
    ];
    const softSecondary = [
      "bg-slate-300/20 border-secondary text-slate-500",
      "dark:bg-darkmode-100/20 dark:border-darkmode-100/30 dark:text-slate-300",
      "[&:hover:not(:disabled)]:bg-slate-300/10",
      "[&:hover:not(:disabled)]:dark:bg-darkmode-100/10 [&:hover:not(:disabled)]:dark:border-darkmode-100/20",
    ];
    const softSuccess = [
      "bg-success/20 border-success/5 text-success",
      "dark:border-success/20",
      "[&:hover:not(:disabled)]:bg-success/10 [&:hover:not(:disabled)]:border-success/10",
    ];
    const softWarning = [
      "bg-warning/20 border-warning/5 text-warning",
      "dark:border-warning/20",
      "[&:hover:not(:disabled)]:bg-warning/10 [&:hover:not(:disabled)]:border-warning/10",
    ];
    const softPending = [
      "bg-pending/20 border-pending/5 text-pending",
      "dark:border-pending/20",
      "[&:hover:not(:disabled)]:bg-pending/10 [&:hover:not(:disabled)]:border-pending/10",
    ];
    const softDanger = [
      "bg-danger/20 border-danger/5 text-danger",
      "dark:border-danger/20",
      "[&:hover:not(:disabled)]:bg-danger/10 [&:hover:not(:disabled)]:border-danger/10",
    ];
    const softDark = [
      "bg-dark/20 border-dark/5 text-dark",
      "dark:bg-darkmode-800/30 dark:border-darkmode-800/60 dark:text-slate-300",
      "[&:hover:not(:disabled)]:bg-dark/10 [&:hover:not(:disabled)]:border-dark/10",
      "[&:hover:not(:disabled)]:dark:bg-darkmode-800/50 [&:hover:not(:disabled)]:dark:border-darkmode-800",
    ];

    return (
      <Component
        {...props}
        ref={ref}
        className={twMerge([
          generalStyles,
          size === "sm" && small,
          size === "lg" && large,
          variant === "primary" && primary,
          variant === "secondary" && secondary,
          variant === "success" && success,
          variant === "warning" && warning,
          variant === "pending" && pending,
          variant === "danger" && danger,
          variant === "dark" && dark,
          variant === "outline-primary" && outlinePrimary,
          variant === "outline-secondary" && outlineSecondary,
          variant === "outline-success" && outlineSuccess,
          variant === "outline-warning" && outlineWarning,
          variant === "outline-pending" && outlinePending,
          variant === "outline-danger" && outlineDanger,
          variant === "outline-dark" && outlineDark,
          variant === "soft-primary" && softPrimary,
          variant === "soft-secondary" && softSecondary,
          variant === "soft-success" && softSuccess,
          variant === "soft-warning" && softWarning,
          variant === "soft-pending" && softPending,
          variant === "soft-danger" && softDanger,
          variant === "soft-dark" && softDark,
          variant === "facebook" && facebook,
          variant === "twitter" && twitter,
          variant === "instagram" && instagram,
          variant === "linkedin" && linkedin,
          rounded && "rounded-full",
          elevated && "shadow-md",
          props.className,
        ])}
      >
        {children}
      </Component>
    );
  },
);

export default Button;
