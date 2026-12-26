import { CharacterSheetContentProps } from "../CharacterSheet";
import CharacterAbilities from "./abilities/CharacterAbilities";
import CharacterSheetCarousel from "./CharacterSheetCarousel";
import getCharacterSheetPages from "./CharacterSheetPages";
import CharacterProficiencies from "./proficiencies/CharacterProficiencies";
import CharacterSavingThrows from "./savingThrows/CharacterSavingThrows";
import CharacterSenses from "./senses/CharacterSenses";
import CharacterSkills from "./skills/CharacterSkills";

export default function PhoneSizeSheet({
  character,
  characterSheet,
  inventory,
  equippedItems,
  text,
  lang,
}: CharacterSheetContentProps) {
  const subPages = [
    {
      key: "abilities",
      content: (
        <div className="mx-auto flex max-w-screen-xs flex-col gap-y-1.5">
          <CharacterAbilities character={character} text={text.abilities} />
          <CharacterSavingThrows
            character={character}
            characterSheet={characterSheet}
            text={text.savingThrows}
            equippedItems={equippedItems}
            lang={lang}
          />
          <CharacterSenses
            character={character}
            characterSheet={characterSheet}
            equippedItems={equippedItems}
            text={text.senses}
          />
        </div>
      ),
    },
    {
      key: "skills",
      content: (
        <CharacterSkills
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          text={text.skills}
          lang={lang}
        />
      ),
    },
    {
      key: "proficiencies",
      content: (
        <CharacterProficiencies
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          lang={lang}
          text={text.proficiencies}
        />
      ),
    },
    ...getCharacterSheetPages({
      character,
      characterSheet,
      inventory,
      equippedItems,
      text,
      lang,
    }),
  ];

  return (
    <CharacterSheetCarousel
      pages={subPages}
      className="relative mx-0 mt-2 w-screen max-w-none flex-none overflow-hidden"
      gapClassName="gap-2"
      pageClassName="h-full overflow-x-hidden overflow-y-auto"
      firstPageClassName="max-h-[85dvh]"
      fitHeightToFirstPage
      fullViewportWidth
    />
  );
}
