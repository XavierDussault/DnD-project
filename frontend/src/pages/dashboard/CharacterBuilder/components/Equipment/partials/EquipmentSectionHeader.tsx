import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { ReactNode } from "react";
import CollapsibleSectionHeader from "../../CollapsibleSectionHeader";

interface Props {
  readonly title: ReactNode;
  readonly endContent?: ReactNode;
  readonly isOpen: boolean;
  readonly onOpen: (value: boolean) => void;
  readonly mode?: DisplayMode;
}

export default function EquipmentSectionHeader({
  title,
  endContent,
  isOpen,
  onOpen,
  mode = DisplayMode.REGULAR,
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
      mode={mode}
    />
  );
}
