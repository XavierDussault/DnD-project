import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { isLegacyItem } from "../../utils/equipmentUtils";
import EquipmentActionsSection from "./EquipmentActionsSection";
import { EquipmentCardProps } from "./EquipmentCard";
import EquipmentChargesSection from "./EquipmentChargesSection";
import EquipmentPropertiesSection from "./EquipmentPropertiesSection";
import EquipmentSpellSection from "./EquipmentSpellSection";

interface Props extends Omit<EquipmentCardProps, "sectionId"> {
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly onRemoveClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
  readonly onChargeUpdated: (chargeUsed: number) => void;
}

export default function EquipmentDescription({
  item,
  character = undefined,
  lang,
  isReadonly = true,
  text,
  onAddClicked,
  onRemoveClicked,
  onEquipClicked,
  onUnequipClicked,
  onChargeUpdated,
}: Props) {
  const DESCRIPTION_TEXT = text.description;

  const getLocationText = ({
    isContainer,
    hasParentContainer,
    parentName,
  }: {
    isContainer: boolean;
    hasParentContainer: boolean;
    parentName?: string;
  }): string => {
    if (isContainer) {
      return "In inventory";
    } else if (hasParentContainer) {
      return `In ${parentName}`;
    } else {
      return "In Equipment";
    }
  };

  const description =
    lang === "en" ? item.equipment.descriptionEn : item.equipment.descriptionFr;

  return (
    <>
      <div>
        <div className="italic">
          {isLegacyItem(item.equipment) && `${DESCRIPTION_TEXT.legacy} •`}{" "}
          {text.header.equipmentTypes[item.equipment.equipmentType]},{" "}
          {DESCRIPTION_TEXT.rarity[item.equipment.rarity]}
        </div>
        {!isReadonly && (
          <div className="font-normal pb-2.5">{getLocationText(item)}</div>
        )}
        <div>
          {!isReadonly && item.equipment.uses?.amount && (
            <EquipmentChargesSection
              item={item}
              text={DESCRIPTION_TEXT.charges}
              onChargeUpdated={onChargeUpdated}
            />
          )}
          {!isReadonly && item.equipment.spells && (
            <EquipmentSpellSection item={item} text={DESCRIPTION_TEXT.spells} />
          )}
        </div>
      </div>
      <EquipmentPropertiesSection
        equipment={item.equipment}
        character={character}
        text={DESCRIPTION_TEXT.properties}
      />
      <div className="mt-2.5 border-t border-t-[#eaeaea] pt-2.5">
        {description?.paragraphs.map((paragraph, index) => {
          const key = `equipment-paragraph-${lang}${index}`;
          return <Paragraph key={key} paragraph={paragraph} />;
        })}
      </div>
      <EquipmentActionsSection
        item={item}
        text={DESCRIPTION_TEXT.actions}
        isEquipped={item.isEquipped}
        isReadonly={isReadonly}
        onAddClicked={onAddClicked}
        onRemoveClicked={onRemoveClicked}
        onEquipClicked={onEquipClicked}
        onUnequipClicked={onUnequipClicked}
      />
    </>
  );
}
