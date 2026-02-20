import SpellSectionHeader from "./SpellSectionHeader";
import SpellSectionBody from "./SpellSectionBody";
import { SpellSectionIds } from "../../utils/spell-section-ids";

interface Props {
  readonly sectionId: SpellSectionIds;
  readonly headerText: string;
  readonly headerExtra?: string;
  readonly handleEvent: (sectionId: string) => void;
  readonly isOpen: boolean;
  readonly hasFilters?: boolean;
}

export default function SpellSection({
  sectionId,
  headerText,
  headerExtra = undefined,
  handleEvent,
  isOpen,
  hasFilters = true,
}: Props) {
  return (
    <div className="mt-1.5">
      <SpellSectionHeader
        isOpen={isOpen}
        handleEvent={() => handleEvent(sectionId)}
        text={headerText}
        extra={headerExtra}
      />
      {isOpen && (
        <SpellSectionBody hasFilters={hasFilters} sectionId={sectionId} />
      )}
    </div>
  );
}
