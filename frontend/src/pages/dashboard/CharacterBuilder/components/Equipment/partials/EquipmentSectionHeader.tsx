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
      <div className="items-center flex flex-1 min-w-0 text-[15px]">
        <div className="flex-1 min-w-0 font-bold">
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
