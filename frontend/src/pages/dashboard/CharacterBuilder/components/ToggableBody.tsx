import type { ReactNode } from "react";

interface Props {
  readonly isOpen: boolean;
  readonly children?: ReactNode | null;
}
export default function ToggableBody({ isOpen, children = null }: Props) {
  return (
    <div
      className={`px-3.75 after:-inset-x-0.75 after:bg-size-[100%_24px] after:z-5 group relative -top-2.5 mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white text-sm leading-[1.7] transition-all duration-200 after:absolute after:-bottom-2 after:h-6 after:bg-paper-bottom after:bg-no-repeat after:content-[''] ${
        isOpen
          ? "overflow-visible"
          : "max-h-0 overflow-hidden border-none py-0 after:hidden"
      }`}
    >
      <div
        className={`transition-all duration-200 ${
          isOpen
            ? "max-h-125 overflow-y-auto overflow-x-hidden py-6"
            : "max-h-0 overflow-hidden py-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
