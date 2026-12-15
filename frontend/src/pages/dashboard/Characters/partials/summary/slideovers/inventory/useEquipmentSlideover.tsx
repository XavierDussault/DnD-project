import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import {
  CharacterEquipmentItem,
  getEquipmentName,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { useSlideoverManager } from "../../../slideover/useSlideoverManager";
import EquipmentSlideoverContent from "./EquipmentSlideoverContent";

export function useEquipmentSlideover(
  character: Character,
  item: CharacterEquipmentItem | undefined,
  lang: string,
  text: EquipmentCardText,
) {
  const slideoverContent = useMemo(
    () =>
      item ? (
        <EquipmentSlideoverContent
          item={item}
          lang={lang}
          text={text}
          character={character}
        />
      ) : null,
    [character, item, lang, text],
  );

  const slideoverKey = item
    ? item.item.id || getEquipmentName(item.equipment, lang, text.header.names)
    : "";

  const config = useMemo(
    () =>
      item
        ? {
            title: (
              <span
                className={`italic ${
                  item.equipment.rarity === Rarity.COMMON
                    ? "text-[#12181c]"
                    : getRarityClassName(item.equipment.rarity)
                }`}
              >
                {getEquipmentName(item.equipment, lang, text.header.names)}
                {item.equipment.requireAttunement.needsAttunement && (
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
                src={item.equipment.image}
                width="32"
                alt=""
              />
            ),
            content: slideoverContent,
            deps: [slideoverContent],
          }
        : null,
    [item, lang, text, slideoverContent],
  );

  const openSlideover = useSlideoverManager(
    config ?? {
      title: null,
      content: null,
      deps: [],
    },
    slideoverKey,
  );

  return item ? openSlideover : undefined;
}
