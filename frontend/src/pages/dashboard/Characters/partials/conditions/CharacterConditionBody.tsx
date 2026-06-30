import { ReactNode } from "react";

interface Props {
  readonly isOpen: boolean;
  readonly children: ReactNode;
}

export default function CharacterConditionBody({ isOpen, children }: Props) {
  return (
    <div
      className={`relative transition-all duration-200 ${
        isOpen ? "max-h-full" : "max-h-0 overflow-hidden"
      }`}
    >
      <div className="mb-3.75 mt-1.25 [&_p]:mb-3.75 border border-white bg-[#f9f9f9] p-2.5 shadow-[0_0_0_1px_#e0e0e0] [&_li+li]:mt-1">
        {children}
      </div>
    </div>
  );
}
