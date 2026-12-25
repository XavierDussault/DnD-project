import type { ReactNode } from "react";

interface Props {
  readonly icon: ReactNode;
  readonly label: string;
  readonly onClick: () => void;
}

export default function RestButton({ icon, label, onClick }: Props) {
  return (
    <div>
      <button
        type="button"
        className="rounded-xs px-1.25 sm:px-3.25 flex cursor-pointer items-center justify-center text-nowrap border border-theme-1 py-0.5 text-center font-roboto-condensed text-[10px] font-bold uppercase sm:rounded-sm sm:py-1 sm:text-[13px]"
        onClick={onClick}
      >
        <div className="inline-block size-3 align-middle sm:size-4">{icon}</div>
        <span className="ml-1.5">{label}</span>
      </button>
    </div>
  );
}
