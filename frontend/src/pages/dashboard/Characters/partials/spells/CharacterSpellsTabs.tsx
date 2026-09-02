import ConcentrationIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/ConcentrationIcon";
import RitualIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/RitualIcon";
import clsx from "clsx";

interface Props {
  readonly spellLevels: number[];
  readonly hasConcentrationSpells: boolean;
  readonly hasRitualSpells: boolean;
  readonly allSpellsButtonText: string;
  readonly selectedTab: string;
  readonly setSelectedTab: (tab: string) => void;
}

export default function CharacterSpellsTabs({
  spellLevels,
  hasConcentrationSpells,
  hasRitualSpells,
  allSpellsButtonText,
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
        {allSpellsButtonText}
      </button>
      {spellLevels.map((level) => {
        const tabKey = `level-${level}`;
        return (
          <button
            key={`spellFilters-${level}`}
            type="button"
            className={className(tabKey)}
            onClick={() => setSelectedTab(tabKey)}
          >
            {`- ${level} -`}
          </button>
        );
      })}
      {hasConcentrationSpells && (
        <button
          type="button"
          className={className("concentration")}
          onClick={() => setSelectedTab("concentration")}
        >
          <ConcentrationIcon className="size-3" />
        </button>
      )}
      {hasRitualSpells && (
        <button
          type="button"
          className={className("ritual")}
          onClick={() => setSelectedTab("ritual")}
        >
          <RitualIcon className="size-3" />
        </button>
      )}
    </div>
  );
}
