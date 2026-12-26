import BigFrame from "@/assets/frame/BigFrame.svg?react";
import { useState } from "react";
import { CharacterSheetContentProps } from "../CharacterSheet";
import getCharacterSheetPages from "./CharacterSheetPages";
import CharacterSheetSummaryNavigation from "./summary/CharacterSheetSummaryNavigation";

export default function CharacterSummary({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
  inventory,
}: CharacterSheetContentProps) {
  const menuItems = getCharacterSheetPages({
    character,
    characterSheet,
    inventory,
    equippedItems,
    text,
    lang,
  });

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
