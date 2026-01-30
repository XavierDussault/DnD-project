import clsx from "clsx";
import { cloneElement, createContext, useContext, useMemo } from "react";
import { Link as RouterLink } from "react-router-dom";

interface BreadcrumbProps
  extends React.PropsWithChildren,
    React.ComponentPropsWithoutRef<"nav"> {
  light?: boolean;
  children: React.ReactElement | React.ReactElement[];
}

const breadcrumbContext = createContext<{
  light: boolean;
}>({ light: false });

interface LinkProps
  extends React.PropsWithChildren,
    React.ComponentPropsWithoutRef<"li"> {
  to?: string;
  active?: boolean;
  key?: number;
}

const Breadcrumb: React.FC<BreadcrumbProps> & {
  Link: React.FC<LinkProps>;
} = function Breadcrumb({ className, light = false, children }: BreadcrumbProps) {
  const value = useMemo(() => ({ light }), [light]);

  return (
    <breadcrumbContext.Provider value={value}>
      <nav className={clsx(["flex", className])} aria-label="breadcrumb">
        <ol
          className={clsx([
            "flex items-center text-theme-1 dark:text-slate-300",
            light && "text-white/90",
          ])}
        >
          {Array.isArray(children)
            ? children.map((item, key) => cloneElement(item, { key }))
            : children}
        </ol>
      </nav>
    </breadcrumbContext.Provider>
  );
};

const BreadcrumbLink: React.FC<LinkProps> = function BreadcrumbLink({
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
          "before:absolute before:inset-y-0 before:my-auto before:ml-[-1.125rem] before:block before:size-3.5 before:-rotate-90 before:bg-chevron-black before:content-[''] before:[background-size:100%]",
        breadcrumb.light &&
          key > 0 &&
          "before:absolute before:inset-y-0 before:my-auto before:ml-[-1.125rem] before:block before:size-3.5 before:-rotate-90 before:bg-chevron-white before:content-[''] before:[background-size:100%]",
        key > 0 && "dark:before:bg-chevron-black",
        !breadcrumb.light &&
          active &&
          "cursor-text text-slate-600 dark:text-slate-400",
        breadcrumb.light && "text-white/90",
      ])}
      {...attr}
    >
      <RouterLink to={to}>{children}</RouterLink>
    </li>
  );
};

Breadcrumb.Link = BreadcrumbLink;

export default Breadcrumb;
