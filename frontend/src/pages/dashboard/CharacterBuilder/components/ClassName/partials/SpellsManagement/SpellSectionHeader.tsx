import CollapsibleSectionHeader from "../../../CollapsibleSectionHeader";

interface Props {
  readonly isOpen: boolean;
  readonly handleEvent: () => void;
  readonly text: string;
  readonly extra?: string;
  readonly mode?: "regular" | "compact";
}

export default function SpellSectionHeader({
  isOpen,
  handleEvent,
  text,
  extra = "",
  mode = "regular",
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
