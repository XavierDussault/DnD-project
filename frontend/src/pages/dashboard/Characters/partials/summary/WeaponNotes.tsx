import WeaponPropertiesText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponPropertiesText";
import WeaponsText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponsText";
import { useMemo } from "react";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";
import ItemRowNotes from "./ItemRowNotes";
import { getWeaponNotes } from "./utils/weaponNotesUtils";

interface Props {
  readonly weapon: Weapon;
  readonly equippedItem?: EquipmentItem;
  readonly character: Character;
  readonly equippedItems: EquipmentItem[];
  readonly text: {
    charges: string;
    range: string;
    weapons: WeaponsText;
    weaponProperties: WeaponPropertiesText;
  };
  readonly lang: string;
}

export default function WeaponNotes({
  weapon,
  equippedItem,
  character,
  equippedItems,
  lang,
  text,
}: Props) {
  const parts = useMemo(
    () =>
      getWeaponNotes(
        weapon,
        equippedItem,
        character,
        equippedItems,
        text,
        lang,
      ),
    [weapon, equippedItem, character, equippedItems, text, lang],
  );

  return <ItemRowNotes parts={parts} />;
}
