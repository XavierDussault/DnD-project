import CollapsibleSectionHeader from "../../CollapsibleSectionHeader";

interface Props {
  readonly title: string;
  readonly endContent?: string;
  readonly isOpen: boolean;
  readonly onOpen: (value: boolean) => void;
}

export default function EquipmentSectionHeader({
  title,
  endContent,
  isOpen,
  onOpen,
}: Props) {
  return (
    <CollapsibleSectionHeader
      isOpen={isOpen}
      onOpen={onOpen}
      icon="chevron"
      title={title}
      extra={
        endContent ? (
          <div className="font-roboto-condensed">{endContent}</div>
        ) : undefined
      }
    />
  );
}
