import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { useSpellSlideover } from "../../summary/slideovers/spells/useSpellSlideover";
import { SpellAttackSource } from "../attackTable/SpellAttack";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly spell: SpellAttackSource;
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
  readonly isLast: boolean;
}

export default function ActionSpellItem({
  character,
  equippedItems,
  spell,
  text,
  lang,
  isLast,
}: Props) {
  const openSlideover = useSpellSlideover(
    character,
    equippedItems,
    spell,
    lang,
    text.spells,
  );

  return (
    <>
      <span
        className="cursor-pointer"
        onClick={openSlideover}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
      >
        {text.spells.header.names[spell.spell.name]}
      </span>
      {!isLast && <span className="mr-1.25">,</span>}
    </>
  );
}
