import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { Character } from "~dtos/dto/character-dto";
import { CharacterEquipmentItem } from "../../../utils/equipmentUtils";
import EquipmentDeleteAction from "./EquipmentDeleteAction";
import EquipmentMoveAction from "./EquipmentMoveAction";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly labels: {
    moveLabel: string;
    moveToContainerLabel: string;
    deleteLabel: string;
  };
  readonly actions: ReturnType<typeof useEquipmentInventoryActions>;
  readonly lang: string;
}

export default function EquipmentMoveAndDeleteActions({
  character,
  item,
  labels,
  actions,
  lang,
}: Props) {
  return (
    <>
      <EquipmentMoveAction
        character={character}
        item={item}
        labels={labels}
        onMove={actions.onMoveToContainerClicked}
        lang={lang}
      />

      <EquipmentDeleteAction
        label={labels.deleteLabel}
        onRemove={actions.onRemoveClicked}
      />
    </>
  );
}
