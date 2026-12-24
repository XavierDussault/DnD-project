import type { ReactNode } from "react";
import type { CharacterSheetContentProps } from "../CharacterSheet";
import CharacterActions from "./actions/CharacterActions";
import CharacterBackground from "./background/CharacterBackground";
import CharacterFeatures from "./featuresAndTraits/CharacterFeatures";
import CharacterInventory from "./inventory/CharacterInventory";
import CharacterNotes from "./notes/CharacterNotes";
import CharacterSpells from "./spells/CharacterSpells";

export interface CharacterSheetPage {
  readonly key: string;
  readonly label: string;
  readonly content: ReactNode;
}

export default function getCharacterSheetPages({
  character,
  characterSheet,
  inventory,
  equippedItems,
  text,
  lang,
}: CharacterSheetContentProps): CharacterSheetPage[] {
  return [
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
}
