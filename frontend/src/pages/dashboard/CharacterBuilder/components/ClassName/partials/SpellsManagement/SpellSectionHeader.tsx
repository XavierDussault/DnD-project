import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import CollapsibleSectionHeader from "../../../CollapsibleSectionHeader";

interface Props {
  readonly isOpen: boolean;
  readonly handleEvent: () => void;
  readonly text: string;
  readonly extra?: string;
  readonly mode?: DisplayMode;
}

export default function SpellSectionHeader({
  isOpen,
  handleEvent,
  text,
  extra = "",
  mode = DisplayMode.REGULAR,
}: Props) {
  return (
    <CollapsibleSectionHeader
      isOpen={isOpen}
      onOpen={() => handleEvent()}
      icon="atlas"
      title={`${text} ${extra ?? ""}`}
      mode={mode}
    />
  );
}
