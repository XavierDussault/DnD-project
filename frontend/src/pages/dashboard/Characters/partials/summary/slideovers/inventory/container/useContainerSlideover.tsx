import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import {
  CharacterEquipmentItem,
  ContainerGroup,
  getEquipmentName,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { useSlideoverManager } from "../../../../slideover/useSlideoverManager";
import ContainerSlideoverContent from "./ContainerSlideoverContent";

export function useContainerSlideover(
  character: Character,
  containerGroup: ContainerGroup,
  name: string,
  lang: string,
  text: CharacterInventoryText["slideover"],
  item?: CharacterEquipmentItem,
) {
  const slideoverContent = useMemo(
    () => (
      <ContainerSlideoverContent
        item={item}
        containerGroup={containerGroup}
        name={name}
        lang={lang}
        text={text}
        character={character}
      />
    ),
    [character, containerGroup, item, lang, name, text],
  );

  const slideoverKey = item
    ? item.item.id ||
      getEquipmentName(
        item.equipment,
        lang,
        text.addItems.equipmentCard.header.names,
      )
    : containerGroup.id;

  const config = useMemo(
    () => ({
      title: item ? (
        <span
          className={`italic ${
            item.equipment.rarity === Rarity.COMMON
              ? "text-[#12181c]"
              : getRarityClassName(item.equipment.rarity)
          }`}
        >
          {name}
          {item.equipment.requireAttunement.needsAttunement && (
            <AttunementIcon
              className="ml-0.75 mr-0 inline-block size-3"
              aria-hidden="true"
            />
          )}
        </span>
      ) : (
        <span className={`italic ${"text-[#12181c]"}`}>{name}</span>
      ),
      content: slideoverContent,
      deps: [slideoverContent],
    }),
    [item, name, slideoverContent],
  );

  const openSlideover = useSlideoverManager(config, slideoverKey);

  return openSlideover;
}
