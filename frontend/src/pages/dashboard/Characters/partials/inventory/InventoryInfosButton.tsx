import { ReactNode } from "react";

interface Props {
  readonly children?: ReactNode;
  readonly onClick: () => void;
}

export default function InventoryInfosButton({ children, onClick }: Props) {
  return (
    <button
      className="max-w-1/2 box-border flex cursor-pointer items-start justify-center gap-0 rounded-sm bg-transparent p-1.5 text-left align-baseline font-roboto-condensed text-[13px] font-bold leading-none tracking-normal text-[#12181c] transition-all duration-300 hover:bg-[color-mix(in_srgb,#12181c,transparent_90%)]"
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
