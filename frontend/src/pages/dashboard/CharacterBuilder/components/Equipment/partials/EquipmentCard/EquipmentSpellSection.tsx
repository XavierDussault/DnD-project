import Concentration from "@/assets/icons/Concentration.svg";
import Tippy from "@/components/Base/Tippy";
import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { findReferenceSpell } from "~dtos/utils/spellsUtils";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";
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
    <div className="border-t border-t-[#edeae8] pt-2.5 mt-2.5">
      {item.equipment.spells?.map((spell) => {
        const referenceSpell = findReferenceSpell(spell.name);
        return (
          <div
            className="flex my-1.25 mx-0"
            key={`${item.equipment.name}-${spell.name}`}
          >
            <div className="flex-1">
              <span className="text-[#12181c] italic">
                {text.spellNames[spell.name]}
                {referenceSpell?.concentration && (
                  <div className="ml-0.75 inline-block">
                    <Tippy content={text.concentration}>
                      <img
                        src={Concentration}
                        className="size-3 mr-0"
                        alt={text.concentration}
                      />
                    </Tippy>
                  </div>
                )}
                <span className="text-[#75838b] font-normal ml-0.75">{`(${text.level(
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
