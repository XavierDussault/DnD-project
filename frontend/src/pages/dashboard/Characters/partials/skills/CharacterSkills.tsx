import LongFrame from "@/assets/frame/LongFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { SKILLS } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import CharacterSkill from "./CharacterSkill";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["skills"];
  readonly lang: string;
}

export default function CharacterSkills({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
}: Props) {
  return (
    <div className="px-6.5 py-2.5 max-md:relative max-md:h-full md:relative md:p-0 lg:absolute lg:-top-px lg:left-56">
      <section className="md:-mr-1.25 md:w-90.25 md:h-191.25 md:py-3.25 lg:w-67 flex flex-col max-md:relative max-md:h-full max-md:overflow-hidden md:px-5">
        <div className="absolute inset-0 overflow-hidden">
          <LongFrame className="size-full" />
        </div>
        <div
          className="relative z-10 mx-4 py-2.5 max-md:flex max-md:min-h-0 max-md:flex-1 max-md:flex-col sm:px-5 md:relative md:m-0 md:p-0"
          role="table"
        >
          <div className="mb-1.25 flex" role="row">
            <div className="w-7.5" role="columnheader">
              <abbr
                aria-hidden="true"
                title={text.proficiency}
                className="font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b]"
              >
                {text.proficiencyAbbreviation}
              </abbr>
            </div>
            <div className="px-1.25 w-10 py-0" role="columnheader">
              <abbr
                aria-hidden="true"
                title={text.modifier}
                className="font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b]"
              >
                {text.modifierAbbreviation}
              </abbr>
            </div>
            <div className="flex-1" role="columnheader">
              <span className="font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b]">
                {text.skillHeader}
              </span>
            </div>
            <div className="pr-2.5" role="columnheader">
              <span className="font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b]">
                {text.bonusHeader}
              </span>
            </div>
          </div>
          <div
            className="max-h-172 overflow-y-auto max-md:max-h-full max-md:min-h-0 max-md:flex-1"
            role="rowgroup"
          >
            {SKILLS.sort((a, b) =>
              text.skills[a.name].localeCompare(text.skills[b.name], lang),
            ).map((skill) => (
              <CharacterSkill
                key={skill.name}
                skill={skill}
                character={character}
                characterSheet={characterSheet}
                equippedItems={equippedItems}
                text={text}
                lang={lang}
              />
            ))}
          </div>
        </div>
        <div className="md:bottom-1.25 mt-auto text-center font-roboto-condensed text-sm font-bold uppercase md:absolute md:inset-x-0 md:flex md:justify-center md:bg-none md:p-0 md:text-[13px]">
          {/* <Tippy content="Manage" className="inline-flex items-center"> */}
          <span className="relative inline-flex cursor-pointer align-middle">
            {text.manageSkills}
          </span>
          {/* <span className="ml-0.75 bg-gear bg-size-[16px_16px] inline-block size-4 align-top"></span> */}
          {/* </Tippy> */}
        </div>
      </section>
    </div>
  );
}
