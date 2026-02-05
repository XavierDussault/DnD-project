import { forwardRef, useState, ReactNode, ElementType, Fragment } from "react";
import { twMerge } from "tailwind-merge";
import { Transition } from "@headlessui/react";

type PolymorphicRef<C extends ElementType> =
  React.ComponentPropsWithRef<C>["ref"];

type PolymorphicProps<C extends ElementType, Props = {}> = Props & {
  as?: C;
} & Omit<React.ComponentPropsWithoutRef<C>, keyof Props | "as">;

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
  | "soft-dark";

interface AlertOwnProps {
  children?: ReactNode | ((props: { dismiss: () => void }) => ReactNode);
  dismissible?: boolean;
  variant?: Variant;
  onShow?: () => void;
  onShown?: () => void;
  onHide?: () => void;
  onHidden?: () => void;
  className?: string;
}

export type AlertProps<C extends ElementType = "div"> = PolymorphicProps<
  C,
  AlertOwnProps
>;

type AlertComponent = <C extends ElementType = "div">(
  props: AlertProps<C> & { ref?: PolymorphicRef<C> }
) => ReactNode;

function AlertImpl<C extends ElementType = "div">({ as, dismissible, variant, className, children, ...rest }: AlertProps<C>,
  ref: PolymorphicRef<C>) {
  const [show, setShow] = useState(true);
  const Component = as ?? "div";

    // Main Colors
    const primary = [
      "bg-primary border-primary text-white",
      "dark:border-primary",
    ];
    const secondary = [
      "bg-secondary/70 border-secondary/70 text-slate-500",
      "dark:border-dark-400 dark:bg-dark-400 dark:text-slate-300",
    ];
    const success = [
      "bg-success border-success text-slate-900",
      "dark:border-success",
    ];
    const warning = [
      "bg-warning border-warning text-slate-900",
      "dark:border-warning",
    ];
    const pending = [
      "bg-pending border-pending text-white",
      "dark:border-pending",
    ];
    const danger = [
      "bg-danger border-danger text-white",
      "dark:border-danger",
    ];
    const dark = [
      "bg-dark border-dark text-white",
      "dark:bg-dark-800 dark:border-transparent dark:text-slate-300",
    ];

    // Outline
    const outlinePrimary = [
      "border-primary text-primary",
      "dark:border-primary",
    ];
    const outlineSecondary = [
      "border-secondary text-slate-500",
      "dark:border-dark-100/40 dark:text-slate-300",
    ];
    const outlineSuccess = [
      "border-success text-success dark:border-success",
      "dark:border-success",
    ];
    const outlineWarning = [
      "border-warning text-warning",
      "dark:border-warning",
    ];
    const outlinePending = [
      "border-pending text-pending",
      "dark:border-pending",
    ];
    const outlineDanger = [
      "border-danger text-danger",
      "dark:border-danger",
    ];
    const outlineDark = [
      "border-dark text-dark",
      "dark:border-dark-800 dark:text-slate-300",
    ];

    // Soft Color
    const softPrimary = [
      "bg-primary/20 border-primary/5 text-primary",
      "dark:bg-primary/20 dark:border-primary",
    ];
    const softSecondary = [
      "bg-slate-300/10 border-secondary text-slate-500",
      "dark:bg-dark-100/20 dark:border-dark-100/30 dark:text-slate-300",
    ];
    const softSuccess = [
      "bg-success/20 border-success/5 text-success",
      "dark:border-success/20",
    ];
    const softWarning = [
      "bg-warning/20 border-warning/5 text-warning",
      "dark:border-warning/20",
    ];
    const softPending = [
      "bg-pending/20 border-pending/5 text-pending",
      "dark:border-pending/20",
    ];
    const softDanger = [
      "bg-danger/20 border-danger/5 text-danger",
      "dark:border-danger/20",
    ];
    const softDark = [
      "bg-dark/20 border-dark/5 text-dark",
      "dark:bg-dark-800/30 dark:border-dark-800/60 dark:text-slate-300",
    ];

    return (
      <Transition
        as={Fragment}
        show={show}
        enter="transition-all ease-linear duration-150"
        enterFrom="invisible opacity-0 translate-y-1"
        enterTo="visible opacity-100 translate-y-0"
        leave="transition-all ease-linear duration-150"
        leaveFrom="visible opacity-100 translate-y-0"
        leaveTo="invisible opacity-0 translate-y-1"
      >
        <Component
          {...rest}
          ref={ref}
          role="alert"
          className={twMerge([
            "relative border rounded-md px-5 py-3.5",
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
            dismissible && "pl-5 pr-16",
            className,
          ])}
        >
          {typeof children === "function"
            ? children({ dismiss: () => setShow(false) })
            : children}
        </Component>
      </Transition>
    );
  }

const Alert = forwardRef(
  AlertImpl as unknown as (
    props: AlertProps<ElementType>,
    ref: React.ForwardedRef<any>
  ) => ReactNode
) as AlertComponent;

type DismissButtonProps<C extends React.ElementType> = PolymorphicComponentProp<
  C,
  {
    as?: C extends string ? "button" | "a" : C;
  }
>;

function DismissButton<C extends React.ElementType = "button">({
  as,
  children,
  ...props
}: DismissButtonProps<C>) {
  const Component = as ?? "button";

  return (
    <Component
      {...props}
      type="button"
      aria-label="Close"
      className={twMerge([
        "text-slate-800 py-2 px-3 absolute right-0 my-auto mr-2",
        props.className,
      ])}
    >
      {children}
    </Component>
  );
}

const AlertComponentObject = Object.assign(Alert, { DismissButton });

export default AlertComponentObject;
