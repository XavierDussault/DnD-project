import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { SpellSectionIds } from "../../utils/spell-section-ids";
import SpellSectionBody from "./SpellSectionBody";
import SpellSectionHeader from "./SpellSectionHeader";

interface Props {
  readonly sectionId: SpellSectionIds;
  readonly headerText: string;
  readonly headerExtra?: string;
  readonly handleEvent: (sectionId: string) => void;
  readonly isOpen: boolean;
  readonly hasFilters?: boolean;
  readonly mode?: DisplayMode;
}

export default function SpellSection({
  sectionId,
  headerText,
  headerExtra = undefined,
  handleEvent,
  isOpen,
  hasFilters = true,
  mode = DisplayMode.REGULAR,
}: Props) {
  return (
    <div className="mt-1.5">
      <SpellSectionHeader
        isOpen={isOpen}
        handleEvent={() => handleEvent(sectionId)}
        text={headerText}
        extra={headerExtra}
        mode={mode}
      />
      {isOpen && (
        <SpellSectionBody
          hasFilters={hasFilters}
          sectionId={sectionId}
          mode={mode}
        />
      )}
    </div>
  );
}
