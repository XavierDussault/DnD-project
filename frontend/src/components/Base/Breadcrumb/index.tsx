import clsx from "clsx";
import { createContext, useContext, cloneElement } from "react";
import { Link } from "react-router-dom";

interface BreadcrumbProps
  extends React.PropsWithChildren,
    React.ComponentPropsWithoutRef<"nav"> {
  light?: boolean;
  children: React.ReactElement | React.ReactElement[];
}

const breadcrumbContext = createContext<{
  light: boolean;
}>({ light: false });

function Breadcrumb({ className, light = false, children }: BreadcrumbProps) {
  return (
    <breadcrumbContext.Provider value={{ light }}>
      <nav className={clsx(["flex", className])} aria-label="breadcrumb">
        <ol
          className={clsx([
            "text-theme-1 flex items-center dark:text-slate-300",
            { "text-white/90": light },
          ])}
        >
          {Array.isArray(children)
  ? children.map((item, key) =>
    cloneElement(item, { key })
    )
  : children}
        </ol>
      </nav>
    </breadcrumbContext.Provider>
  );
}

interface LinkProps
  extends React.PropsWithChildren,
    React.ComponentPropsWithoutRef<"li"> {
  to?: string;
  active?: boolean;
  key?: number;
}

Breadcrumb.Link = function ({
  className,
  to = "",
  active = false,
  children,
  key = 0,
  ...attr
}: LinkProps) {
  const breadcrumb = useContext(breadcrumbContext);
  return (
    <li
      className={clsx([
        className,
        key > 0 && "relative ml-5 pl-0.5",
        !breadcrumb.light &&
          key > 0 &&
          "before:bg-chevron-black before:bg-size-[100%] before:absolute before:inset-y-0 before:my-auto before:-ml-[1.125rem] before:size-[14px] before:-rotate-90 before:content-['']",
        breadcrumb.light &&
          key > 0 &&
          "before:bg-chevron-white before:bg-size-[100%] before:absolute before:inset-y-0 before:my-auto before:-ml-[1.125rem] before:size-[14px] before:-rotate-90 before:content-['']",
        key > 0 && "dark:before:bg-chevron-black",
        !breadcrumb.light &&
          active &&
          "cursor-text text-slate-600 dark:text-slate-400",
        breadcrumb.light && active && "text-white/70",
      ])}
      {...attr}
    >
      <Link to={to}>{children}</Link>
    </li>
  );
};

export default Breadcrumb;
