import BigFrame from "@/assets/frame/BigFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { CharacterSheetContentProps } from "../CharacterSheet";
import CharacterActions from "./actions/CharacterActions";
import CharacterBackground from "./background/CharacterBackground";
import CharacterFeatures from "./featuresAndTraits/CharacterFeatures";
import CharacterInventory from "./inventory/CharacterInventory";
import CharacterNotes from "./notes/CharacterNotes";
import CharacterSpells from "./spells/CharacterSpells";
import CharacterSheetSummaryNavigation from "./summary/CharacterSheetSummaryNavigation";

const getMenuItems = (
  character: Character,
  characterSheet: CharacterSheet,
  inventory: Inventory,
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
      />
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
    content: (
      <CharacterInventory
        character={character}
        inventory={inventory}
        text={text.inventory}
        lang={lang}
      />
    ),
  },
  {
    key: "features",
    label: text.summary.features,
    content: (
      <CharacterFeatures
        character={character}
        equippedItems={equippedItems}
        text={text.featuresAndTraits}
        actionsText={text.actions}
        lang={lang}
      />
    ),
  },
  {
    key: "background",
    label: text.summary.background,
    content: (
      <CharacterBackground
        character={character}
        text={text.background}
        lang={lang}
      />
    ),
  },
  {
    key: "notes",
    label: text.summary.notes,
    content: <CharacterNotes character={character} text={text.notes} />,
  },
];

export default function CharacterSummary({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
  inventory,
}: CharacterSheetContentProps) {
  const menuItems = getMenuItems(
    character,
    characterSheet,
    inventory,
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
