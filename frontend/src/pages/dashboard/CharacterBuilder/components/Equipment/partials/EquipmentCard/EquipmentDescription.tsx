import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";
import EquipmentActionsSection from "./EquipmentActionsSection";
import EquipmentChargesSection from "./EquipmentChargesSection";
import EquipmentSpellSection from "./EquipmentSpellSection";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly lang: string;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"];
  readonly isAdded?: boolean;
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly onRemoveClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
}

export default function EquipmentDescription({
  item,
  lang,
  isReadonly = true,
  text,
  isAdded = false,
  onAddClicked,
  onRemoveClicked,
  onEquipClicked,
  onUnequipClicked,
}: Props) {
    const description = lang === "en" ? item.equipment.descriptionEn : item.equipment.descriptionFr;

  return (
    <>
      <div>
        <div className="italic lowercase">Legacy • Wand, Uncommon</div>
        <div className="font-normal pb-2.5">
          In Equipment<div></div>
        </div>
        <div>
          {!isReadonly && item.equipment.uses?.amount && (
            <EquipmentChargesSection item={item} text={text.charges} />
          )}
          {!isReadonly && item.equipment.spells && (
            <EquipmentSpellSection item={item} text={text.spells} />
          )}
        </div>
      </div>
      <div className="ct-item-detail__customize" role="list">
        <div
          className="InfoItem_inline__dPVzd styles_item__8bGe2"
          role="listitem"
        >
          <p className="InfoItem_label__+wkfa">Weight:</p>
          <p className="InfoItem_value__rVPhW">--</p>
        </div>
        <div
          className="InfoItem_inline__dPVzd styles_item__8bGe2"
          role="listitem"
        >
          <p className="InfoItem_label__+wkfa">Cost:</p>
          <p className="InfoItem_value__rVPhW">--</p>
        </div>
        <div
          className="InfoItem_inline__dPVzd styles_item__8bGe2"
          role="listitem"
        >
          <p className="InfoItem_label__+wkfa">Source:</p>
          <p className="InfoItem_value__rVPhW">
            <p
              className="styles_reference__4pmEk"
              data-tooltip-id="3b152847-3fa3-4ba0-af7a-9ffee0e2f62b"
              data-tooltip-delay-show="1500"
            >
              <span className="styles_name__mZMFY">
                Player’s Handbook (2014)
              </span>
              <span>, pg. 211</span>
            </p>
            <div className="Tooltip_container__20y9m"></div>
          </p>
        </div>
      </div>
      <div className="mt-2.5 border-t border-t-[#eaeaea] pt-2.5">
        {description?.paragraphs.map((paragraph, index) => {
          const key = `equipment-paragraph-${lang}${index}`;
          return <Paragraph key={key} paragraph={paragraph} />;
        })}
      </div>
      <EquipmentActionsSection
        item={item}
        text={text.actions}
        isAdded={isAdded}
        isReadonly={isReadonly}
        onAddClicked={onAddClicked}
        onRemoveClicked={onRemoveClicked}
        onEquipClicked={onEquipClicked}
        onUnequipClicked={onUnequipClicked}
      />
    </>
  );
}
