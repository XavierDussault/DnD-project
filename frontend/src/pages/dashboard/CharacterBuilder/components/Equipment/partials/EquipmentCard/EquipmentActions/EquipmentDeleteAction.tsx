interface Props {
  readonly label: string;
  readonly onRemove: () => void;
}

export default function EquipmentDeleteAction({ label, onRemove }: Props) {
  return (
    <button
      type="button"
      className="gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 bg-white px-2.5 text-[8px] uppercase leading-none tracking-normal text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none"
      onClick={(e) => {
        e.stopPropagation();
        onRemove();
      }}
    >
      {label}
    </button>
  );
}
