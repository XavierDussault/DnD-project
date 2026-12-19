import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import InventoryFormProvider from "@/pages/dashboard/FormProviders/InventoryFormProvider";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Inventory } from "~dtos/dto/inventory";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import PossessionsSlideoverContent from "../summary/slideovers/inventory/PossessionsSlideoverContent";
import SummarySubSection from "../summary/SummarySubSection";

interface Props {
  readonly inventory: Inventory;
  readonly text: CharacterInventoryText;
}

export default function PossessionsSection({ inventory, text }: Props) {
  const openSlideover = useSlideoverManager(
    {
      title: text.otherPossessions,
      content: (
        <InventoryFormProvider inventory={inventory}>
          <PossessionsSlideoverContent
            placeHolder={text.enterNotes}
            text={text}
            inventoryId={inventory.id}
          />
        </InventoryFormProvider>
      ),
      deps: [text, inventory],
    },
    "otherPossessions",
  );

  return (
    <SummarySubSection sectionTitle={text.tabs.possessions}>
      <div
        className="cursor-pointer whitespace-pre-wrap text-xs"
        onClick={openSlideover}
        tabIndex={0}
        role="button"
        onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
      >
        {inventory.possessions ? (
          <div>{inventory.possessions}</div>
        ) : (
          <div className="text-[#75838b]">{text.emptyPossessions}</div>
        )}
      </div>
    </SummarySubSection>
  );
}
