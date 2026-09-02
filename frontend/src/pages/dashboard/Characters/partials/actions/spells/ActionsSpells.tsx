import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SpellAttackSource } from "../attackTable/SpellAttack";
import ActionSpellItem from "./ActionSpellItem";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly spells: SpellAttackSource[];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function ActionsSpells({
  character,
  equippedItems,
  spells,
  text,
  lang,
}: Props) {
  const sortedSpells = useMemo(
    () =>
      [...spells].sort((a, b) =>
        text.spells.header.names[a.spell.name].localeCompare(
          text.spells.header.names[b.spell.name],
        ),
      ),
    [spells, text.spells.header.names],
  );

  return (
    <div className="mb-4">
      <div className="font-roboto-condensed font-bold leading-[1.2]">
        {text.spellsSection}
      </div>
      <div className="border-l-3 py-1.25 my-1.25 ml-1 border-[#eaeaea] pl-2 text-xs">
        <div className="flex flex-wrap">
          {sortedSpells.map((spell, index) => {
            const sourceName = spell.className ?? spell.sourceEquipment?.name;
            return (
              <ActionSpellItem
                character={character}
                equippedItems={equippedItems}
                key={`${sourceName}-${spell.spell.name}-${sourceName}`}
                spell={spell}
                text={text}
                lang={lang}
                isLast={index === sortedSpells.length - 1}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
