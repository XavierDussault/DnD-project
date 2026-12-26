import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { getEquipmentName } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import Equipment from "~dtos/constants/equipment/equipment";
import { ClassName } from "~dtos/enums/class-name";

interface Props {
  readonly className?: ClassName;
  readonly sourceEquipment?: Equipment;
  readonly classNames: Partial<Record<ClassName, string>>;
  readonly equipmentNames: AllEquipmentNamesText;
  readonly lang: string;
}

export default function SpellSourceLabel({
  className,
  sourceEquipment,
  classNames,
  equipmentNames,
  lang,
}: Props) {
  if (className) {
    return <span>{classNames[className]}</span>;
  }
  if (sourceEquipment) {
    return (
      <span className={getRarityClassName(sourceEquipment.rarity)}>
        {getEquipmentName(sourceEquipment, lang, equipmentNames)}
      </span>
    );
  }
  return null;
}
