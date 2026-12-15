interface Props {
  readonly isActive: boolean;
  readonly activeLabel: string;
  readonly inactiveLabel: string;
  readonly onToggle: () => void;
}

export default function EquipmentToggleButton({
  isActive,
  activeLabel,
  inactiveLabel,
  onToggle,
}: Props) {
  return (
    <button
      type="button"
      className={`gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 px-2.5 text-[8px] uppercase leading-none tracking-normal transition-all
        ${
          isActive
            ? "bg-theme-1 text-white hover:bg-[color-mix(in_srgb,#C53131,#232b2f_20%)] hover:text-white"
            : "bg-white text-theme-1 hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
        }`}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
    >
      {isActive ? activeLabel : inactiveLabel}
    </button>
  );
}
