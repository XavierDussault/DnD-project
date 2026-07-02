import MediumFrame from "@/assets/frame/MediumFrame.svg?react";
import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import useSavingThrowsAdvantageDisadvantage from "../../hooks/useSavingThrowsAdvantageDisadvantage";
import { selectModifierEntries } from "../../utils/skillsUtils";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import ModifierEntryRow from "./ModifierEntryRow";
import SavingThrowsGrid from "./SavingThrowsGrid";
import SavingThrowsSlideoverContent from "./SavingThrowsSlideoverContent";

interface Props {
  readonly character: Character;
  readonly text: CharacterSheetText["savingThrows"];
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly lang: string;
}

export default function CharacterSavingThrows({
  character,
  characterSheet,
  text,
  equippedItems,
  lang,
}: Props) {
  const { modifierEntries } = useSavingThrowsAdvantageDisadvantage(
    character,
    characterSheet,
    equippedItems,
    text,
    lang,
  );

  const openSkillDetails = useSlideoverManager(
    {
      title: text.savingThrows,
      content: (
        <SavingThrowsSlideoverContent
          character={character}
          characterSheet={characterSheet}
          text={text}
          modifierEntries={modifierEntries}
        />
      ),
      deps: [character, characterSheet, text],
    },
    `saving-throws`,
  );

  return (
    <div className="w-full md:relative lg:absolute">
      <section className="py-3.25 lg:w-57.5 h-55 md:h-50 md:w-70.25 relative flex w-full flex-col px-5">
        <div className="absolute inset-0">
          <MediumFrame className="h-55 md:h-50 w-full" />
        </div>
        <div className="md:relative">
          <SavingThrowsGrid
            character={character}
            characterSheet={characterSheet}
            text={text}
          />
        </div>
        <div
          className="md:-mt-1"
          onClick={openSkillDetails}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => handleKeyboardEvent(e, openSkillDetails)}
        >
          <div className="md:leading-2.75 relative flex flex-col justify-center gap-1.5 overflow-hidden text-[11px] leading-[1.1] md:gap-0 md:truncate lg:gap-1">
            {selectModifierEntries(modifierEntries).map((entry, i) => (
              <ModifierEntryRow
                key={`${entry.sources.map((s) => s.name).join("-")}-${i}`}
                entry={entry}
                iconSize="sm"
                displaySource={false}
              />
            ))}
          </div>
        </div>
        <div
          className="md:bottom-1.25 mt-auto text-center font-roboto-condensed text-sm font-bold uppercase md:absolute md:inset-x-0 md:flex md:justify-center md:bg-none md:p-0 md:text-[13px]"
          onClick={openSkillDetails}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => handleKeyboardEvent(e, openSkillDetails)}
        >
          <Tippy content="Manage" className="inline-flex items-center">
            <span className="align-middlen relative inline-flex cursor-pointer">
              {text.savingThrows}
            </span>
            <span className="ml-0.75 bg-gear bg-size-[16px_16px] inline-block size-4 align-top"></span>
          </Tippy>
        </div>
      </section>
    </div>
  );
}
