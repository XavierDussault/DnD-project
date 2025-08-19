import { OptionGroup } from "~dtos/constants/classes/character-class";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../TogglableLayout";
import { SpeciesFeature } from "~dtos/constants/species/species";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { SpeciesName } from "~dtos/enums/species/species-name";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";

interface Props extends TogglableLayoutProps {
  readonly feature: SpeciesFeature;
  readonly featuresText: SpecieModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly speciesName?: SpeciesName;
  readonly speciesText: SpeciesNameText;
  readonly displaySpeciesName?: boolean;
}

function SpecieFeatureHeader({
  feature,
  featuresText,
  optionsGroup = [],
  speciesName = undefined,
  speciesText,
  displaySpeciesName = false,
  onOpen,
  isOpen,
  isMissingValue,
}: Props) {
  let choicesAmount = 0;
  optionsGroup.forEach((choice) => {
    choicesAmount += choice.upgrades.times;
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
              {featuresText.feats[feature.name]}
              {displaySpeciesName && speciesName
                ? ` (${speciesText[speciesName]})`
                : ""}
            </div>
            <div className="mt-[3px] flex flex-wrap overflow-hidden text-ellipsis font-roboto text-[11px] leading-none text-[#12181ca3]">
              {choicesAmount > 0 && (
                <span>
                  {choicesAmount} {featuresText.choices}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </TogglableLayout>
  );
}
export default SpecieFeatureHeader;
