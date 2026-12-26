import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import ChargeCheckbox from "@/pages/dashboard/CharacterBuilder/components/ChargeCheckbox";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import EquipmentMoveAction from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentActions/EquipmentMoveAction";
import {
  canEquipItem,
  CharacterEquipmentItem,
  getEquipmentName,
  isLegacyItem,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import TogglableLayout from "@/pages/dashboard/CharacterBuilder/components/TogglableLayout";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { Character } from "~dtos/dto/character-dto";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly lang: string;
  readonly text: EquipmentCardText;
  readonly isOpen: boolean;
  readonly onOpen: (value: boolean) => void;
  readonly enableMoveAction: boolean;
}

export default function ContainerItemHeader({
  character,
  item,
  lang,
  text,
  isOpen,
  onOpen,
  enableMoveAction,
}: Props) {
  const { updateItem } = useInventory(character.inventoryId);
  const { onMoveToContainerClicked } = useEquipmentInventoryActions(
    character,
    item,
    text,
  );

  return (
    <TogglableLayout onOpen={onOpen} isOpen={isOpen} mode={DisplayMode.COMPACT}>
      <div className="flex min-w-0 flex-1 items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-center">
            <div className="pr-1.25">
              <div>
                {canEquipItem(item) ? (
                  <ChargeCheckbox
                    onChange={() =>
                      updateItem({
                        inventoryId: character.inventoryId,
                        itemId: item.item.id,
                        isEquipped: !item.item.isEquipped,
                      })
                    }
                    checked={item.item.isEquipped}
                  />
                ) : (
                  <div className="flex size-6 items-center justify-center text-[#75838b]">
                    --
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1 text-[13px]">
              <span className={getRarityClassName(item.equipment.rarity)}>
                {getEquipmentName(item.equipment, lang, text.header.names)}
              </span>
              {item.item.isAttuned && (
                <AttunementIcon className="ml-0.75 inline-block size-3" />
              )}
              {!enableMoveAction && (
                <span className="ml-0.75 text-[10px] text-[#75838b]">
                  {isLegacyItem(item.equipment)
                    ? `(${text.header.legacy})`
                    : ""}
                </span>
              )}
            </div>
            {enableMoveAction && (
              <div className="ml-1.25">
                <EquipmentMoveAction
                  character={character}
                  item={item}
                  labels={{
                    moveLabel: text.description.actions.move,
                    moveToContainerLabel:
                      text.description.actions.moveToContainer,
                  }}
                  onMove={onMoveToContainerClicked}
                  lang={lang}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </TogglableLayout>
  );
}
