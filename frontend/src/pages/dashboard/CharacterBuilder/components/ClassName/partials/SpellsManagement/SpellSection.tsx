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
  readonly mode?: "regular" | "compact";
}

export default function SpellSection({
  sectionId,
  headerText,
  headerExtra = undefined,
  handleEvent,
  isOpen,
  hasFilters = true,
  mode = "regular",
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
