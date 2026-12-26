import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { CharacterEquipmentItem } from "../../../utils/equipmentUtils";
import EquipmentAttuneAction from "./EquipmentAttuneAction";
import EquipmentDeleteAction from "./EquipmentDeleteAction";
import EquipmentEquipAction from "./EquipmentEquipAction";
import EquipmentMoveAction from "./EquipmentMoveAction";
import EquipmentQuantityField from "./EquipmentQuantityField";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly actions: ReturnType<typeof useEquipmentInventoryActions>;
}

export default function EquipmentActionsCompactSection({
  character,
  item,
  isReadonly = true,
  text,
  actions,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const { canAttuneMoreItems } = useCharacterEquippedItems(character);

  return (
    <div className="relative mt-2.5 flex flex-wrap items-center justify-center gap-2 overflow-hidden border-t border-[#eaeaea] pt-2.5">
      <EquipmentQuantityField
        item={item}
        isReadonly={isReadonly}
        text={text}
        actions={actions}
        mode={DisplayMode.COMPACT}
      />
      {!isReadonly && (
        <EquipmentEquipAction item={item} labels={text} actions={actions} />
      )}
      <EquipmentAttuneAction
        item={item}
        canAttuneMoreItems={canAttuneMoreItems}
        labels={text}
        actions={actions}
      />
      {!isReadonly && (
        <>
          <EquipmentMoveAction
            character={character}
            item={item}
            labels={{
              moveLabel: text.move,
              moveToContainerLabel: text.moveToContainer,
            }}
            onMove={actions.onMoveToContainerClicked}
            lang={lang}
          />

          <EquipmentDeleteAction
            label={text.delete}
            onRemove={actions.onRemoveClicked}
          />
        </>
      )}
    </div>
  );
}
