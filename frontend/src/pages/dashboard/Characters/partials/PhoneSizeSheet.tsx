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

export default function PhoneSizeSheet({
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
        <div className="flex flex-col gap-y-1.5">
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
    <div
      className="relative mx-auto mt-2 max-w-screen-xs overflow-hidden"
      ref={emblaRef}
    >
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
