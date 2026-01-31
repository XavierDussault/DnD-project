import { useState } from "react";

interface Props {
  readonly text: string;
  readonly onClick: () => void;
}

export default function SpellFilterButton({ text, onClick }: Props) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="mb-1.5 mr-1.5">
      <button
        type="button"
        className={`py-1.25 box-border inline-flex min-w-8 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#96bf6b] px-3 text-sm font-medium uppercase leading-relaxed  no-underline transition-[background-color] duration-[0.25s] hover:shadow-[0_0_2px_color-mix(in_srgb,#96bf6b,#232b2f_20%)] ${
          isActive ? "bg-[#96bf6b] text-white" : "bg-white text-[#96bf6b]"
        }`}
        onClick={() => {
          setIsActive(!isActive);
          onClick();
        }}
      >
        <div className="flex items-start justify-center">
          <span>{text}</span>
        </div>
      </button>
    </div>
  );
}
