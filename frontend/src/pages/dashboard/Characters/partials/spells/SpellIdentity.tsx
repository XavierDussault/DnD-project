import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ConcentrationIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/ConcentrationIcon";
import RitualIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/RitualIcon";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";
import SpellSourceLabel from "../summary/SpellSourceLabel";

interface Props {
  readonly spellSource: SpellAttackSource;
  readonly text: CharacterSheetText["spells"];
  readonly lang: string;
}

export default function SpellIdentity({ spellSource, text, lang }: Props) {
  const { spell, className, sourceEquipment } = spellSource;

  return (
    <div className="w-30.75 flex-1 md:flex-none">
      <div className="inline-flex font-roboto-condensed text-sm">
        <span className="italic text-[#12181c]">
          {text.spellCard.header.names[spell.name]}
        </span>
        {spell.concentration && (
          <ConcentrationIcon className="ml-0.75 size-3" />
        )}
        {spell.ritual && <RitualIcon className="ml-0.75 size-3" />}
      </div>
      <div className="font-roboto-condensed text-[10px] text-[#75838b]">
        <SpellSourceLabel
          className={className}
          sourceEquipment={sourceEquipment}
          classNames={text.classes}
          equipmentNames={text.equipmentNames}
          lang={lang}
        />
      </div>
    </div>
  );
}
