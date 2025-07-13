import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { OptionGroup } from "~dtos/constants/classes/character-class";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../TogglableLayout";
import { SpeciesFeature } from "~dtos/constants/species/species";

interface Props extends TogglableLayoutProps {
  readonly feature: SpeciesFeature;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
}

function SpecieFeatureHeader({
  feature,
  text,
  optionsGroup = [],
  onOpen,
  isOpen,
  isMissingValue,
}: Props) {
  let choicesAmount = 0;
  optionsGroup.forEach((choice) => {
    choicesAmount += choice.updgrades.times;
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
              <span>{text.level}</span>
            </div>
          </div>
        </div>
      </div>
    </TogglableLayout>
  );
}
export default SpecieFeatureHeader;
