import clsx from "clsx";

interface Props {
  readonly menuItems: {
    readonly key: string;
    readonly label: string;
    readonly isSelected: boolean;
    readonly onClick: () => void;
  }[];
}

export default function CharacterSheetSummaryNavigation({ menuItems }: Props) {
  return (
    <menu className="relative mb-4 flex list-none flex-row gap-4 p-0">
      {menuItems.map((item) => (
        <li key={item.key}>
          <button
            className={clsx(
              "traling-[normal] py-0.75 flex items-center border-b-2 border-none bg-none text-[14px] font-bold uppercase leading-none",
              item.isSelected
                ? "border-theme-1 text-[#12181c]"
                : "border-transparent  text-[#75838b]",
            )}
            role="radio"
            aria-checked={item.isSelected}
            onClick={item.onClick}
          >
            {item.label}
          </button>
        </li>
      ))}
    </menu>
  );
}
