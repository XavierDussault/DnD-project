import SpellSectionHeader from "./SpellSectionHeader";
import SpellSectionBody from "./SpellSectionBody";

interface Props {
  readonly sectionId: string;
  readonly headerText: string;
  readonly headerExtra?: string;
  readonly children?: JSX.Element;
  readonly handleEvent: (sectionId: string) => void;
  readonly isOpen: boolean;
}

export default function SpellSection({
  sectionId,
  headerText,
  headerExtra = undefined,
  children = undefined,
  handleEvent,
  isOpen,
}: Props) {
  return (
    <div className="mt-1.5">
      <SpellSectionHeader
        isOpen={isOpen}
        handleEvent={() => handleEvent(sectionId)}
        text={headerText}
        extra={headerExtra}
      />
      {isOpen && <SpellSectionBody>{children}</SpellSectionBody>}
    </div>
  );
}
