import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import useEmblaCarousel from "embla-carousel-react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import CharacterAbilities from "./abilities/CharacterAbilities";
import CharacterActions from "./actions/CharacterActions";
import CharacterProficiencies from "./proficiencies/CharacterProficiencies";
import CharacterSavingThrows from "./savingThrows/CharacterSavingThrows";
import CharacterSenses from "./senses/CharacterSenses";
import CharacterSkills from "./skills/CharacterSkills";
import CharacterSpells from "./spells/CharacterSpells";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText;
  readonly lang: string;
}

export default function TabletSizeSheet({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
}: Props) {
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    loop: true,
  });

  const subPages = [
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
    {
      key: "actions",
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
      content: (
        <CharacterSpells
          character={character}
          equippedItems={equippedItems}
          text={text.spells}
          lang={lang}
        />
      ),
    },
  ];

  return (
    <div className="relative mt-2 overflow-hidden" ref={emblaRef}>
      <div className="flex w-full">
        {subPages.map((subPage) => (
          <div key={subPage.key} className="relative min-w-0 flex-[0_0_100%]">
            {subPage.content}
          </div>
        ))}
      </div>
    </div>
  );
}
