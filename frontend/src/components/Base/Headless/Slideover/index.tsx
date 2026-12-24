import { Dialog as HeadlessDialog, Transition, TransitionChild } from "@headlessui/react";
import { createContext, Fragment, useContext, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

type Size = "sm" | "md" | "lg" | "xl";

const slideoverContext = createContext<{
  open: boolean;
  zoom: boolean;
  size: Size;
  showBackdrop: boolean;
}>({
  open: false,
  zoom: false,
  size: "md",
  showBackdrop: true,
});

function Slideover({
  children,
  className,
  as = "div",
  open = false,
  onClose,
  staticBackdrop,
  size = "md",
  showBackdrop = true,
  ...props
}: ExtractProps<typeof HeadlessDialog> & {
  size?: Size;
  staticBackdrop?: boolean;
  showBackdrop?: boolean;
}) {
  const focusElement = useRef<HTMLElement | null>(null);
  const [zoom, setZoom] = useState(false);

  return (
    <slideoverContext.Provider
      value={{
        open,
        zoom,
        size,
        showBackdrop,
      }}
    >
      <Transition appear as={Fragment} show={open}>
        <HeadlessDialog
          as={as}
          onClose={(value) => {
            if (!staticBackdrop) {
              return onClose(value);
            }
            setZoom(true);
            setTimeout(() => {
              setZoom(false);
            }, 300);
          }}
          initialFocus={focusElement}
          className={twMerge(["relative z-60", className])}
          {...props}
        >
          {children}
        </HeadlessDialog>
      </Transition>
    </slideoverContext.Provider>
  );
}

Slideover.Panel = function ({
  children,
  className,
  as = "div",
  ...props
}: ExtractProps<typeof HeadlessDialog.Panel> & {
  size?: Size;
}) {
  const slideover = useContext(slideoverContext);
  return (
    <>
      {slideover.showBackdrop && (
        <TransitionChild
          as="div"
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-[400ms]"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
          className="bg-linear-to-b backdrop-blur-xs fixed inset-0 from-theme-1/50 to-black/50"
          aria-hidden="true"
        />
      )}
      <TransitionChild
        as="div"
        enter="ease-in-out duration-500"
        enterFrom="opacity-0 -mr-[100%]"
        enterTo="opacity-100 mr-0"
        leave="ease-in-out duration-[400ms]"
        leaveFrom="opacity-100 mr-0"
        leaveTo="opacity-0 -mr-[100%]"
        className="fixed inset-y-0 right-0"
      >
        <HeadlessDialog.Panel
          as={as}
          className={twMerge([
            "h-screen flex flex-col bg-white relative shadow-md transition-transform dark:bg-darkmode-600",
            slideover.size === "md" && "xs:w-85 w-80",
            slideover.size === "sm" && "sm:w-75",
            slideover.size === "lg" && "sm:w-150",
            slideover.size === "xl" && "sm:w-150 lg:w-225",
            slideover.zoom && "scale-105",
            className,
          ])}
          {...props}
        >
          {children}
        </HeadlessDialog.Panel>
      </TransitionChild>
    </>
  );
};

Slideover.Title = function ({
  children,
  className,
  as = "header",
  ...props
}: ExtractProps<typeof HeadlessDialog.Title>) {
  return (
    <HeadlessDialog.Title
      as={as}
      className={twMerge([
        className,
      ])}
      {...props}
    >
      {children}
    </HeadlessDialog.Title>
  );
};

Slideover.Description = function ({
  children,
  className,
  as = "div",
  ...props
}: ExtractProps<typeof HeadlessDialog.Description>) {
  return (
    <HeadlessDialog.Description
      as={as}
      className={twMerge(["overflow-y-auto flex-1", className])}
      {...props}
    >
      {children}
    </HeadlessDialog.Description>
  );
};

Slideover.Footer = function <C extends React.ElementType = "div">({
  children,
  className,
  as,
  ...props
}: {
  as?: C;
} & React.PropsWithChildren &
  React.ComponentPropsWithoutRef<C>) {
  const Component = as ?? "div";

  return (
    <Component
      className={twMerge([
        "px-5 py-3 text-right border-t border-slate-200/60 dark:border-darkmode-400",
        className,
      ])}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Slideover;
