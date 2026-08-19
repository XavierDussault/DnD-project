import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { findReferenceSpell } from "~dtos/utils/spellsUtils";
import ConcentrationIcon from "../../../ClassName/partials/SpellsManagement/ConcentrationIcon";
import RitualIcon from "../../../ClassName/partials/SpellsManagement/RitualIcon";
import { CharacterEquipmentItem } from "../../utils/equipmentUtils";
interface Props {
  readonly item: CharacterEquipmentItem;
  readonly text: EquipmentCardText["description"]["spells"];
}

export default function EquipmentSpellSection({ item, text }: Props) {
  const getChargesText = (cost: number) => {
    if (cost === 0) {
      return text.atWill;
    }
    if (cost === 1) {
      return `${cost} ${text.charge}`;
    }
    return `${cost} ${text.charges}`;
  };

  return (
    <div className="mt-2.5 border-t border-t-[#edeae8] pt-2.5">
      {item.equipment.spells?.map((spell) => {
        const referenceSpell = findReferenceSpell(spell.name);
        return (
          <div
            className="my-1.25 mx-0 flex"
            key={`${item.equipment.name}-${spell.name}`}
          >
            <div className="flex-1">
              <span className="italic text-[#12181c]">
                {text.spellNames[spell.name]}
                {referenceSpell?.concentration && (
                  <div className="ml-0.75 inline-block">
                    <ConcentrationIcon
                      className="mr-0 size-3"
                      aria-hidden="true"
                    />
                  </div>
                )}
                {referenceSpell?.ritual && (
                  <div className="ml-0.75 inline-block">
                    <RitualIcon className="mr-0 size-3" aria-hidden="true" />
                  </div>
                )}
                <span className="ml-0.75 font-normal text-[#75838b]">{`(${text.level(
                  referenceSpell?.level ?? 0,
                )})`}</span>
                {referenceSpell?.edition === 2014 && (
                  <span className="text-[#75838b]"> • {text.legacy}</span>
                )}
              </span>
            </div>
            <div>{getChargesText(spell.cost)}</div>
          </div>
        );
      })}
    </div>
  );
}
