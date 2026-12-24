import useEmblaCarousel from "embla-carousel-react";
import { CharacterSheetContentProps } from "../CharacterSheet";
import CharacterAbilities from "./abilities/CharacterAbilities";
import CharacterActions from "./actions/CharacterActions";
import CharacterBackground from "./background/CharacterBackground";
import CharacterFeatures from "./featuresAndTraits/CharacterFeatures";
import CharacterInventory from "./inventory/CharacterInventory";
import CharacterNotes from "./notes/CharacterNotes";
import CharacterProficiencies from "./proficiencies/CharacterProficiencies";
import CharacterSavingThrows from "./savingThrows/CharacterSavingThrows";
import CharacterSenses from "./senses/CharacterSenses";
import CharacterSkills from "./skills/CharacterSkills";
import CharacterSpells from "./spells/CharacterSpells";

export default function PhoneSizeSheet({
  character,
  characterSheet,
  inventory,
  equippedItems,
  text,
  lang,
}: CharacterSheetContentProps) {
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
    {
      key: "inventory",
      content: (
        <CharacterInventory
          character={character}
          inventory={inventory}
          text={text.inventory}
          lang={lang}
        ></CharacterInventory>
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
      content: <CharacterNotes character={character} text={text.notes} />,
    },
  ];

  return (
    <div
      className="relative mx-auto mt-2 max-w-screen-sm overflow-hidden"
      ref={emblaRef}
    >
      <div className="flex w-full gap-2">
        {subPages.map((subPage) => (
          <div key={subPage.key} className="relative min-w-0 flex-[0_0_100%]">
            {subPage.content}
          </div>
        ))}
      </div>
    </div>
  );
}
