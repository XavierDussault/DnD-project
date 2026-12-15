import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { Character } from "~dtos/dto/character-dto";
import { CharacterEquipmentItem } from "../../../utils/equipmentUtils";
import EquipmentActionsCompactSection from "./EquipmentActionsCompactSection";
import EquipmentActionsRegularSection from "./EquipmentActionsRegularSection";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText;
  readonly mode?: DisplayMode;
}

export default function EquipmentActionsSection({
  character,
  item,
  isReadonly = true,
  text,

  mode = DisplayMode.REGULAR,
}: Props) {
  const actions = useEquipmentInventoryActions(character, item, text);

  return mode === DisplayMode.REGULAR ? (
    <EquipmentActionsRegularSection
      item={item}
      isReadonly={isReadonly}
      text={text.description.actions}
      actions={actions}
    />
  ) : (
    <EquipmentActionsCompactSection
      character={character}
      item={item}
      isReadonly={isReadonly}
      text={text.description.actions}
      actions={actions}
    />
  );
}
