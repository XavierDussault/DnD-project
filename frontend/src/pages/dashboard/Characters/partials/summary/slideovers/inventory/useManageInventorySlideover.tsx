import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { ContainerGroup } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { useSlideoverManager } from "../../../slideover/useSlideoverManager";
import ManageInventorySlideoverContent from "./ManageInventorySlideoverContent";

export function useManageInventorySlideover(
  character: Character,
  containerGroups: ContainerGroup[],
  lang: string,
  text: CharacterInventoryText["slideover"],
) {
  const slideoverContent = useMemo(
    () => (
      <ManageInventorySlideoverContent
        containerGroups={containerGroups}
        lang={lang}
        text={text}
        character={character}
      />
    ),
    [character, containerGroups, lang, text],
  );

  const config = useMemo(
    () => ({
      title: text.manageInventory,
      content: slideoverContent,
      deps: [slideoverContent],
    }),
    [slideoverContent, text.manageInventory],
  );

  const openSlideover = useSlideoverManager(
    config,
    `manage-inventory-${character.inventoryId}  `,
  );

  return openSlideover;
}
