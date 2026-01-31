import type { ReactNode } from "react";

interface Props {
  readonly isOpen: boolean;
  readonly children?: ReactNode | null;
}
export default function ToggableBody({ isOpen, children = null }: Props) {
  return (
    <div
      className={`group px-3.75 after:-inset-x-0.75 after:bg-size-[100%_28px] relative -top-2.5 mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white text-sm leading-[1.7] transition-all duration-200 after:absolute after:-bottom-1 after:h-7 after:bg-paper-bottom after:bg-no-repeat after:content-[''] after:z-100 ${
        isOpen ? "overflow-visible" : "max-h-0 overflow-hidden border-none py-0 after:hidden"
      }`}
    >
      <div
        className={`transition-all duration-200 ${
          isOpen
            ? "max-h-125 overflow-y-auto overflow-x-hidden py-6 group-focus-within:overflow-y-visible group-focus-within:overflow-x-visible"
            : "max-h-0 overflow-hidden py-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
