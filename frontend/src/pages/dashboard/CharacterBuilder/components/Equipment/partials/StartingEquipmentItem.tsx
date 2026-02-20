import Checkbox from "@/components/CheckBox";
import CustomSelect from "@/components/Select/CustomSelect";
import { useFormContext } from "@/hooks/useFormContext";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import Item from "~dtos/constants/equipment/starting-equipment";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { findReferenceEquipment } from "~dtos/utils/equipmentUtils";
import Paragraph from "../../Paragraph";
import { isProficientWith } from "../utils/equipmentUtils";

export interface StartingEquipmentItemProps {
  readonly lang: string;
  readonly text: BuilderEquipmentText["startingEquipment"];
}

interface Props extends StartingEquipmentItemProps {
  readonly checked: boolean;
  readonly item: Item;
  readonly itemKey: string;
  readonly onClick: () => void;
  readonly isFirstInGroup: boolean;
  readonly otherChecked: boolean;
}

export default function StartingEquipmentItem({
  item,
  checked,
  lang,
  text,
  onClick,
  isFirstInGroup,
  itemKey,
  otherChecked,
}: Props) {
  const { watch } = useFormContext();

  const getPlaceholderKey = (type?: string) => {
    if (type && type in text.formsText.placeholdersValues) {
      return type as keyof BuilderEquipmentText["startingEquipment"]["formsText"]["placeholdersValues"];
    }

    return "defaultOption" as keyof BuilderEquipmentText["startingEquipment"]["formsText"]["placeholdersValues"];
  };

  const referenceEquipment = item.name
    ? findReferenceEquipment(item.name)
    : null;
  const isProficient = referenceEquipment
    ? isProficientWith(referenceEquipment)
    : false;

  const isPossession =
    !item.name && !item.gold && !item.choices && !item.bundleItems;

  const itemName = lang === "en" ? item.en : item.fr;

  const description =
    referenceEquipment &&
    (lang === "en"
      ? referenceEquipment.descriptionEn
      : referenceEquipment.descriptionFr);

  const mainSelectName = `${itemKey}.choice`;
  const value = watch(mainSelectName);

  return (
    <div
      className={clsx([
        "cursor-pointer flex p-2.5 relative",
        !isFirstInGroup &&
          `border-t border-dotted border-t-[#f2f2f2] before:bg-transparent before:text-[#979a9e] before:text-[11px] before:left-8.25 before:leading-none before:p-1.25 before:absolute before:uppercase before:-top-2.75 ${
            lang === "en" ? "before:content-['or']" : "before:content-['ou']"
          }`,
        item.requireProficiency && !isProficient && "cursor-default",
        ((!isProficient && item.requireProficiency) || otherChecked) &&
          "bg-[#f2f2f2] text-[#aaa]",
      ])}
    >
      <div className="font-bold leading-none min-w-6.75 pr-1.75 relative">
        <div>
          <Checkbox checked={checked} onChange={onClick} />
        </div>
      </div>
      <div className="flex flex-1 flex-col leading-[1.4]">
        <div className={checked ? "font-bold" : ""}>
          <span
            onClick={
              item.requireProficiency && !isProficient ? undefined : onClick
            }
            onKeyDown={(e) =>
              handleKeyboardEvent(
                e,
                item.requireProficiency && !isProficient ? undefined : onClick,
              )
            }
            role="button"
            tabIndex={0}
          >
            {itemName} {item.requireProficiency && `(${text.ifProficient})`}
          </span>
        </div>
        {item.requireProficiency && !isProficient && (
          <div className="text-[#ff0000] text-xs">
            {text.missingRequiredProficiency}
          </div>
        )}
        {checked && item.choices !== undefined && (
          <div className="mt-1.25">
            <CustomSelect
              id={mainSelectName}
              name={mainSelectName}
              placeholder={text.formsText.placeholder(
                text.formsText.placeholdersValues[
                  getPlaceholderKey(item.choices?.type)
                ],
              )}
              options={item.choices.options}
              allowEmpty
              value={value}
              hasRequiredValue={false}
            />
          </div>
        )}
        {checked &&
          item.bundleItems?.map((bundleItem, index) => {
            const key = `${itemKey}.bundle-${index}`;
            const bundleValue = watch(key);
            return "choices" in bundleItem && bundleItem.choices ?(

              <div className="mt-1.25">
                <CustomSelect
                  id={key}
                  name={key}
                  placeholder={text.formsText.placeholder(
                    text.formsText.placeholdersValues[
                      getPlaceholderKey(bundleItem.choices?.type)
                    ],
                  )}
                  options={bundleItem.choices.options}
                  allowEmpty
                  value={bundleValue}
                  hasRequiredValue={false}
                />
              </div>
            ):<></>;
          })}
        {checked && isPossession && (
          <div>
            <div className="border-t border-t-[#f2f2f2] leading-[1.3] mt-2.5 pt-2.5 text-xs">
              {text.itemsAddedTo} <strong>{text.otherPossessions}</strong>
            </div>
          </div>
        )}
        {checked &&
          referenceEquipment?.equipmentType ===
            EquipmentType.EQUIPMENT_PACK && (
            <div>
              <div className="border-t border-t-[#f2f2f2] leading-[1.3] mt-2.5 pt-2.5 text-xs">
                {description?.paragraphs.map((paragraph, index) => {
                  const key = `pack-paragraph-${lang}${index}`;
                  return <Paragraph key={key} paragraph={paragraph} />;
                })}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
