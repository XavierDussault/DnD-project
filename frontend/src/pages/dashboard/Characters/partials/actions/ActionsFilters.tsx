import clsx from "clsx";

interface Props {
  readonly buttons: { key: string; label: string }[];
  readonly activeButtonKey: string;
  readonly onButtonClick: (key: string) => void;
}

export default function ActionsFilters({
  buttons,
  activeButtonKey,
  onButtonClick,
}: Props) {
  return (
    <div className="mb-4 flex flex-wrap justify-center gap-1 lg:lg:justify-start">
      {buttons.map((button) => (
        <button
          type="button"
          key={button.key}
          className={clsx(
            "my-0.75 px-1.25 relative cursor-pointer rounded-sm border-2 border-[#ecedee] bg-[#ecedee] py-0.5 font-roboto-condensed text-xs font-bold uppercase text-[#75838b]",
            button.key === activeButtonKey &&
              "border-theme-1! bg-theme-1! text-[#f9fafa]",
          )}
          onClick={() => onButtonClick(button.key)}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}
