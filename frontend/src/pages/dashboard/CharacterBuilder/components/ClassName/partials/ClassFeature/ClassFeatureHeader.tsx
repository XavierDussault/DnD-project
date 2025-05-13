import clsx from "clsx";
import Lucide from "@/components/Base/Lucide";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";
import { ClassLevel } from "~dtos/dto/character-dto";

interface Props {
  readonly feature: Feature;
  readonly classLevel: ClassLevel;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
  readonly isMissingValue: boolean;
}

function ClassFeatureHeader({
  feature,
  classLevel,
  text,
  optionsGroup = [],
  onOpen,
  isOpen,
  isMissingValue,
}: Props) {
  let choicesAmount = 0;
  optionsGroup.forEach((choice) => {
    if (
      choice.updgrades.level >= feature.level &&
      choice.updgrades.level <= classLevel.level
    ) {
      choicesAmount += choice.updgrades.times;
    }
  });

  const handleEvents = () => onOpen(!isOpen);

  return (
    <div
      aria-checked={isOpen}
      role="switch"
      tabIndex={0}
      className={clsx([
        "relative z-[2] flex h-[65px] cursor-pointer items-center bg-paper-white bg-[length:100%_65px] bg-clip-border px-4 transition-[background-image] duration-200 hover:bg-old-paper",
        "[&.open]:bg-old-paper [&.open]:duration-100",
        "[&.missing]:bg-paper-white-highlight [&.missing]:hover:bg-old-paper-highlight [&.missing]:before:absolute [&.missing]:before:-left-1 [&.missing]:before:top-0 [&.missing]:before:z-[3] [&.missing]:before:flex [&.missing]:before:size-5 [&.missing]:before:items-center [&.missing]:before:justify-center [&.missing]:before:rounded-[50%] [&.missing]:before:bg-[#1c9aef] [&.missing]:before:font-bold [&.missing]:before:text-white [&.missing]:before:content-['!'] [&.missing]:[&.open]:bg-old-paper-highlight",
        { open: isOpen },
        { missing: isMissingValue },
      ])}
      onClick={() => handleEvents()}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, () => handleEvents());
      }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center">
          <div className="min-w-0 flex-1">
            <div className="font-roboto text-[15px] font-medium leading-[1.1]">
              {text.feats[feature.name]}
            </div>
            <div className="mt-[3px] flex flex-wrap overflow-hidden text-ellipsis font-roboto text-[11px] leading-none text-[#12181ca3]">
              {choicesAmount > 0 && (
                <span className="after:px-[5px] after:py-0 after:content-['•'] ">
                  {choicesAmount} {text.choices}
                </span>
              )}
              <span>
                {text.level} {feature.level}
              </span>
            </div>
          </div>
        </div>
      </div>
      <Lucide
        icon="ChevronDown"
        strokeWidth={2}
        size={28}
        className={`ml-[5px] cursor-pointer transition-all duration-200 ${
          !isOpen ? "rotate-180" : ""
        }`}
      />
    </div>
  );
}
export default ClassFeatureHeader;
