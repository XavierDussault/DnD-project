import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { useSlideoverManager } from "../../../slideover/useSlideoverManager";
import ManageSpellsSlideoverContent from "./ManageSpellsSlideoverContent";

export default function useManageSpellSlideover(
  character: Character,
  text: CharacterSheetText["spells"],
) {
  return useSlideoverManager(
    {
      title: text.manageSpells,
      content: (
        <ManageSpellsSlideoverContent character={character} text={text} />
      ),
      deps: [character, text],
    },
    "manageSpells",
  );
}
