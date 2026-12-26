import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import useManageSpellSlideover from "../summary/slideovers/spells/useManageSpellSlideover";

interface Props {
  readonly character: Character;
  readonly onQueryChange: (query: string) => void;
  readonly text: CharacterSheetText["spells"];
}

export default function CharacterSpellsFilters({
  character,
  onQueryChange,
  text,
}: Props) {
  const openManageSpells = useManageSpellSlideover(character, text);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between">
        <InputField
          name="spellFilter"
          startContent={<Lucide icon="Search" />}
          placeholder={text.searchPlaceholder}
          onChange={(e) => onQueryChange(e.target.value.trim())}
          containerClassName="order-2 md:order-1 flex-1 md:w-[unset] mt-0"
          className="px-1.5 py-1"
        />
        <div className="order-1 mb-2.5 w-full pl-0 text-center md:order-2 md:m-0 md:w-[unset] md:pl-2.5">
          <button
            className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-sm border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
            type="button"
            onClick={openManageSpells}
          >
            <span>{text.manageSpells}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
