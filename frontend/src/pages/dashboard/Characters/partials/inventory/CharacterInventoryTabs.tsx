import clsx from "clsx";

interface Props {
  readonly containers: { name: string; id: string }[];
  readonly otherFiltersButtonText: {
    all: string;
    attunement: string;
    possessions: string;
  };
  readonly selectedTab: string;
  readonly setSelectedTab: (tab: string) => void;
}

export default function CharacterInventoryTabs({
  containers,
  otherFiltersButtonText,
  selectedTab,
  setSelectedTab,
}: Props) {
  const className = (buttonKey: string) =>
    clsx(
      "my-0.75 px-1.25 relative cursor-pointer rounded-sm border-2 border-[#ecedee] bg-[#ecedee] py-0.5 font-roboto-condensed text-xs font-bold uppercase text-[#75838b]",
      buttonKey === selectedTab && "border-theme-1! bg-theme-1! text-[#f9fafa]",
    );

  return (
    <div className="mb-4 flex flex-wrap justify-center gap-1 lg:justify-start">
      <button
        type="button"
        className={className("all")}
        onClick={() => setSelectedTab("all")}
      >
        {otherFiltersButtonText.all}
      </button>
      {containers.map(({ name, id }) => {
        const tabKey = `container-${id}`;
        return (
          <button
            key={`itemsFilters-${id}`}
            type="button"
            className={className(tabKey)}
            onClick={() => setSelectedTab(tabKey)}
          >
            {name}
          </button>
        );
      })}
      <button
        type="button"
        className={className("attunement")}
        onClick={() => setSelectedTab("attunement")}
      >
        {otherFiltersButtonText.attunement}
      </button>
      <button
        type="button"
        className={className("possessions")}
        onClick={() => setSelectedTab("possessions")}
      >
        {otherFiltersButtonText.possessions}
      </button>
    </div>
  );
}
