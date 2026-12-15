import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import EquipmentActionsSection from "./EquipmentActions/EquipmentActionsSection";
import { EquipmentCardProps } from "./EquipmentCard";
import EquipmentDescriptionBody from "./EquipmentDescriptionBody";

interface Props extends Omit<EquipmentCardProps, "sectionId"> {}

export default function EquipmentDescription({
  item,
  character,
  lang,
  isReadonly = true,
  text,
  mode = DisplayMode.REGULAR,
}: Props) {
  return (
    <>
      <EquipmentDescriptionBody
        character={character}
        item={item}
        text={text}
        lang={lang}
        isReadonly={isReadonly}
        mode={mode}
      />
      <EquipmentActionsSection
        character={character}
        item={item}
        text={text}
        isReadonly={isReadonly}
        mode={mode}
      />
    </>
  );
}
