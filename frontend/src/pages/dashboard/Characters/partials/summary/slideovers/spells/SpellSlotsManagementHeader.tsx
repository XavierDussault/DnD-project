import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import CollapsibleSectionHeader from "@/pages/dashboard/CharacterBuilder/components/CollapsibleSectionHeader";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";

interface Props {
  readonly spellSlots: Record<number, number>;
  readonly title: string;
  readonly isOpen: boolean;
  readonly onOpen: (open: boolean) => void;
  readonly text: CharacterSheetText["spells"];
}

export default function SpellSlotsManagementHeader({
  spellSlots,
  title,
  isOpen,
  onOpen,
  text,
}: Props) {
  return (
    <CollapsibleSectionHeader
      isOpen={isOpen}
      onOpen={onOpen}
      title={title}
      mode={DisplayMode.COMPACT}
      extra={
        <div className="pr-1.25 test-center flex">
          {Object.entries(spellSlots).map(([level, count]) => (
            <div key={`${title}-${level}`} className="px-0.5">
              <div className="text-[8px]">
                {text.spellCard.description.spellCasting.level(Number(level))}
              </div>
              <div className="text-[10px] font-bold">{count}</div>
            </div>
          ))}
        </div>
      }
    />
  );
}
