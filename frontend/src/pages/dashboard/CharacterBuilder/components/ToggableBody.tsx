import type { ReactNode } from "react";

interface Props {
  readonly isOpen: boolean;
  readonly children?: ReactNode | null;
}
export default function ToggableBody({ isOpen, children = null }: Props) {
  return (
    <div
      className={`after:bg-paper-bottom after:bg-size-[100%_28px] relative top-[-10px] mx-0.5 block
              border-x-2 border-x-[#ece9e9] bg-white px-[15px]
              text-sm leading-[1.7] transition-all
              duration-200 after:absolute after:inset-x-[-3px]
              after:bottom-[-8px] after:h-[28px]
              after:bg-no-repeat after:content-[''] ${
                isOpen
                  ? "max-h-[2000px] overflow-auto py-5"
                  : "max-h-0 overflow-hidden border-none py-0 after:hidden"
              }`}
    >
      {children}
    </div>
  );
}
