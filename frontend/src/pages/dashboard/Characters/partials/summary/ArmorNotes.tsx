import { useMemo } from "react";
import { Armor } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";
import ItemRowNotes from "./ItemRowNotes";
import { getArmorNotes } from "./utils/armorNotesUtils";

interface Props {
  readonly armor: Armor;
  readonly equippedItem?: EquipmentItem;
  readonly character: Character;
  readonly equippedItems: EquipmentItem[];
  readonly chargesText: string;
  readonly lang: string;
}

export default function ArmorNotes({
  armor,
  equippedItem,
  character,
  equippedItems,
  chargesText,
  lang,
}: Props) {
  const parts = useMemo(
    () =>
      getArmorNotes(
        armor,
        equippedItem,
        character,
        equippedItems,
        chargesText,
        lang,
      ),
    [armor, equippedItem, character, equippedItems, chargesText, lang],
  );

  return <ItemRowNotes parts={parts} />;
}
