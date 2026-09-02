import BigFrame from "@/assets/frame/BigFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import CharacterActions from "./actions/CharacterActions";
import CharacterSpells from "./spells/CharacterSpells";
import CharacterSheetSummaryNavigation from "./summary/CharacterSheetSummaryNavigation";

const getMenuItems = (
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"],
  text: CharacterSheetText,
  lang: string,
) => [
  {
    key: "actions",
    label: text.summary.actions,
    content: (
      <CharacterActions
        character={character}
        characterSheet={characterSheet}
        equippedItems={equippedItems}
        text={text.actions}
        lang={lang}
      ></CharacterActions>
    ),
  },
  {
    key: "spells",
    label: text.summary.spells,
    content: (
      <CharacterSpells
        character={character}
        equippedItems={equippedItems}
        text={text.spells}
        lang={lang}
      />
    ),
  },
  {
    key: "inventory",
    label: text.summary.inventory,
    content: <></>,
  },
  {
    key: "features",
    label: text.summary.features,
    content: <></>,
  },
  {
    key: "background",
    label: text.summary.background,
    content: <></>,
  },
  {
    key: "notes",
    label: text.summary.notes,
    content: <></>,
  },
];

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText;
  readonly lang: string;
}

export default function CharacterSummary({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
}: Props) {
  const menuItems = getMenuItems(
    character,
    characterSheet,
    equippedItems,
    text,
    lang,
  );

  const [activeTabKey, setActiveTabKey] = useState(
    menuItems[0]?.key || "actions",
  );

  const activeTabContent = menuItems.find((item) => item.key === activeTabKey)
    ?.content;

  return (
    <div className="absolute right-0 top-28">
      <div className="h-163 w-132 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <BigFrame className="size-full" />
        </div>
        <div className="z-4 relative flex h-full flex-col px-5 pb-4 pt-3">
          <CharacterSheetSummaryNavigation
            menuItems={menuItems.map((item) => ({
              ...item,
              isSelected: activeTabKey === item.key,
              onClick: () => setActiveTabKey(item.key),
            }))}
          />
          <div className="h-full max-h-full min-h-0 overflow-y-auto">
            <section className="h-150 flex max-h-full w-full flex-col">
              {activeTabContent}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
