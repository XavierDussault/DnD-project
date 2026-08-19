import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import {
  CharacterEquipmentItem,
  getEquipmentName,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { useSlideoverManager } from "../../slideover/useSlideoverManager";
import EquipmentSlideoverContent from "./EquipmentSlideoverContent";

export function useEquipmentSlideover(
  character: Character,
  item: CharacterEquipmentItem,
  lang: string,
  text: EquipmentCardText,
) {
  const { equipment } = item;

  const slideoverContent = useMemo(
    () => (
      <EquipmentSlideoverContent
        item={item}
        lang={lang}
        text={text}
        character={character}
      />
    ),
    [character, item, lang, text],
  );

  const slideoverKey =
    item.item.id || getEquipmentName(equipment, lang, text.header.names);

  return useSlideoverManager(
    {
      title: (
        <span className="italic text-[#12181c]">
          {getEquipmentName(equipment, lang, text.header.names)}
          {equipment.requireAttunement.needsAttunement && (
            <AttunementIcon
              className="ml-0.75 mr-0 inline-block size-3"
              aria-hidden="true"
            />
          )}
        </span>
      ),
      titlePreview: (
        <img
          className="mr-1.25 block h-auto"
          src={equipment.image}
          width="32"
        />
      ),
      content: slideoverContent,
      deps: [slideoverContent],
    },
    slideoverKey,
  );
}
