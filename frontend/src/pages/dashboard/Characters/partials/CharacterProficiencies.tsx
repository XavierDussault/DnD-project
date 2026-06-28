import RectangleFrame from "@/assets/frame/RectangleFrame.svg?react";
import Tippy from "@/components/Base/Tippy";
import { ArmorTextEn } from "@/locales/en/CharacterBuilder/Equipment/ArmorTextEn";
import { ToolsTextEn } from "@/locales/en/CharacterBuilder/Equipment/ToolsTextEn";
import { WeaponsTextEn } from "@/locales/en/CharacterBuilder/Equipment/WeaponsTextEn";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import {
  formatArmor,
  formatOrNone,
  formatTools,
  formatWeapons,
} from "../../CharacterBuilder/components/ClassName/utils/classUtils";

interface Prop {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly lang: string;
}

export default function CharacterProficiencies({
  character,
  equippedItems,
  lang,
}: Prop) {
  const equipmentLanguages = equippedItems.flatMap((item) => {
    const equipment = getReferenceEquipment(item);
    return equipment?.languages || [];
  });

  return (
    <div className="pb-17.5 lg:top-104.25 mx-0 pt-2.5 md:relative md:mt-3.5 md:py-0 lg:absolute lg:left-0">
      <section className="md:w-69.5 lg:w-57 md:h-84.5 lg:h-82.5 mx-2.5 mt-0 flex flex-col px-2.5 pb-2.5 pt-0 md:relative md:m-0 md:p-5 md:pt-2.5 lg:py-1.5" >
        <div className="absolute inset-0 overflow-hidden">
          <RectangleFrame className="h-87.5 md:h-84.5 lg:h-82.5 w-full"/>
        </div>
        <div className="h-75 cursor-pointer md:relative md:overflow-y-auto">
          <div className="font-roboto-condensed">
            <div className="text-sm font-bold uppercase text-[#75838b]">
              Armor
            </div>
            <div>
              {formatOrNone(
                formatArmor(ArmorTextEn, lang, character.proficiencies.armor),
                "None",
              )}
            </div>
          </div>
          <div className="mt-2.5 border-t border-[#d8d8d8] pt-2.5 font-roboto-condensed">
            <div className="text-sm font-bold uppercase text-[#75838b]">
              Weapons
            </div>
            <div>
              {formatOrNone(
                formatWeapons(
                  WeaponsTextEn,
                  lang,
                  character.proficiencies.weapons,
                ),
                "None",
              )}
            </div>
          </div>
          <div className="mt-2.5 border-t border-[#d8d8d8] pt-2.5 font-roboto-condensed">
            <div className="text-sm font-bold uppercase text-[#75838b]">
              Tools
            </div>
            <div>
              {formatOrNone(
                formatTools(ToolsTextEn, lang, character.proficiencies.tools),
                "None",
              )}
            </div>
          </div>
          <div className="mt-2.5 border-t border-[#d8d8d8] pt-2.5 font-roboto-condensed">
            <div className="text-sm font-bold uppercase text-[#75838b]">
              Languages
            </div>
            <div>
              {formatOrNone(
                [character.proficiencies.languages, equipmentLanguages].flat()
                  .map((language) => language.name)
                  .join(", "),
                "None",
              )}
            </div>
          </div>
        </div>
     <div className="md:bottom-1.25 mt-auto text-center font-roboto-condensed text-sm font-bold uppercase md:absolute md:inset-x-0 md:flex md:justify-center md:bg-none md:p-0 md:text-[13px]">
          <Tippy content="Manage" className="inline-flex items-center">
            <span className="align-middlen relative inline-flex cursor-pointer">
              Proficiencies & Training
            </span>
            <span className="ml-0.75 bg-gear bg-size-[16px_16px] inline-block size-4 align-top"></span>
          </Tippy>
        </div>
      </section>
    </div>
  );
}
