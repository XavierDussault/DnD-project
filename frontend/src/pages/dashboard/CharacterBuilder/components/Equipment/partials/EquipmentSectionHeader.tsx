import EquipmentSectionLayout from "./EquipmentSectionLayout";

interface Props {
  readonly title: string;
  readonly endContent?: string;
  readonly isOpen: boolean;
  readonly onOpen: (value: boolean) => void;
}

function EquipmentSectionHeader({
  title,
  endContent = undefined,
  isOpen,
  onOpen,
}: Props) {
  return (
    <EquipmentSectionLayout isOpen={isOpen} onOpen={onOpen}>
      <div className="flex min-w-0 flex-1 items-center text-[15px]">
        <div className="min-w-0 flex-1 font-bold">
          <div className="flex items-center">{title}</div>
        </div>
        {endContent && (
          <div className="ml-1.25">
            <div className="font-roboto-condensed">{endContent}</div>
          </div>
        )}
      </div>
    </EquipmentSectionLayout>
  );
}

export default EquipmentSectionHeader;
