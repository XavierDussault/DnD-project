import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import useCharacterEquippedItems from "../../../hooks/useCharacterEquippedItems";
import SummarySubSection from "../../summary/SummarySubSection";
import AttunedItems from "./AttunedItems";
import ItemsToAttune from "./ItemsToAttune";

interface Props {
  readonly character: Character;
  readonly allInventoryItems: CharacterEquipmentItem[];
  readonly inventoryId: string;
  readonly text: CharacterInventoryText;
  readonly lang: string;
}

export default function AttunementSection({
  character,
  allInventoryItems,
  inventoryId,
  text,
  lang,
}: Props) {
  const { updateItem } = useInventory(inventoryId);
  const { attunedItems, canAttuneMoreItems } =
    useCharacterEquippedItems(character);

  const attunableItems = useMemo(
    () =>
      allInventoryItems.filter(
        (item) =>
          item.equipment.requireAttunement.needsAttunement &&
          item.item.isEquipped,
      ),
    [allInventoryItems],
  );

  return (
    <SummarySubSection sectionTitle={text.tabs.attunement}>
      <div className="flex gap-2">
        <AttunedItems
          character={character}
          attunedItems={attunedItems}
          text={text}
          lang={lang}
        />
        <ItemsToAttune
          character={character}
          attunableItems={attunableItems}
          canAttune={canAttuneMoreItems}
          text={text}
          lang={lang}
          onAttunedChange={(itemId, isAttuned) =>
            updateItem({
              itemId,
              isAttuned,
              inventoryId,
            })
          }
        />
      </div>
    </SummarySubSection>
  );
}
