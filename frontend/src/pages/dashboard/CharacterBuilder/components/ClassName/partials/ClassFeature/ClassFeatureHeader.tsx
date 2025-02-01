import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import clsx from "clsx";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";

interface Props {
  readonly feature: Feature;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
}

function ClassFeatureHeader({
  feature,
  text,
  optionsGroup = [],
  onOpen,
  isOpen,
}: Props) {
  let choicesAmount = 0;
  optionsGroup.forEach((choice) => {
    if (choice.updgrades.level === feature.level) {
      choicesAmount += choice.updgrades.times;
    }
  });

  return (
    <div
      className={clsx([
        "h-[65px] bg-clip-border px-4 relative z-[2] flex cursor-pointer items-center bg-paper-white bg-[length:100%_65px] transition-[background-image] duration-200 hover:bg-old-paper",
        "[&.open]:bg-old-paper [&.open]:duration-100",
        { open: isOpen },
      ])}
      onClick={() => onOpen(!isOpen)}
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
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1792 1792"
        className={`ml-[5px] size-4 cursor-pointer transition-all duration-200 ${
          !isOpen ? "rotate-180" : ""
        }`}
      >
        <path
          fill="#999999"
          d="M109,1138.5l742-741c12.7-12.7,27.7-19,45-19s32.3,6.3,45,19l742,741c12.7,12.7,19,27.8,19,45.5 c0,17.7-6.3,32.8-19,45.5l-166,165c-12.7,12.7-27.7,19-45,19s-32.3-6.3-45-19l-531-531l-531,531c-12.7,12.7-27.7,19-45,19 s-32.3-6.3-45-19l-166-165c-12.7-12.7-19-27.8-19-45.5C90,1166.3,96.3,1151.2,109,1138.5z"
        />
      </svg>
    </div>
  );
}
export default ClassFeatureHeader;
