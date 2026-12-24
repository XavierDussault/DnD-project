import { CharacterSheetContentProps } from "../CharacterSheet";
import CharacterAbilities from "./abilities/CharacterAbilities";
import CharacterSheetCarousel from "./CharacterSheetCarousel";
import getCharacterSheetPages from "./CharacterSheetPages";
import CharacterProficiencies from "./proficiencies/CharacterProficiencies";
import CharacterSavingThrows from "./savingThrows/CharacterSavingThrows";
import CharacterSenses from "./senses/CharacterSenses";
import CharacterSkills from "./skills/CharacterSkills";

export default function TabletSizeSheet({
  character,
  characterSheet,
  inventory,
  equippedItems,
  text,
  lang,
}: CharacterSheetContentProps) {
  const pages = [
    {
      key: "abilities",
      content: (
        <div>
          <CharacterAbilities character={character} text={text.abilities} />
          <div className="mt-5 flex justify-between">
            <div>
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
              <CharacterProficiencies
                character={character}
                characterSheet={characterSheet}
                equippedItems={equippedItems}
                lang={lang}
                text={text.proficiencies}
              />
            </div>
            <div>
              <CharacterSkills
                character={character}
                characterSheet={characterSheet}
                equippedItems={equippedItems}
                text={text.skills}
                lang={lang}
              />
            </div>
          </div>
        </div>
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
      pages={pages}
      className="relative  mx-0 mt-2 overflow-hidden"
      gapClassName="gap-4"
      pageClassName="h-full overflow-x-hidden overflow-y-auto"
      firstPageClassName="max-h-full"
      fitHeightToFirstPage
    />
  );
}
