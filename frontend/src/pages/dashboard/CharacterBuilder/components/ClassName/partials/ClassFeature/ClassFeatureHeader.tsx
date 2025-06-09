import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";
import { ClassLevel } from "~dtos/dto/character-dto";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../TogglableLayout";

interface Props extends TogglableLayoutProps {
  readonly feature: Feature;
  readonly classLevel: ClassLevel;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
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
    const upgradeLevel = choice.updgrades.level ?? 0;
    if (upgradeLevel >= feature.level && upgradeLevel <= classLevel.level) {
      choicesAmount += choice.updgrades.times;
    }
  });

  return (
    <TogglableLayout
      onOpen={onOpen}
      isOpen={isOpen}
      isMissingValue={isMissingValue}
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
    </TogglableLayout>
  );
}
export default ClassFeatureHeader;
