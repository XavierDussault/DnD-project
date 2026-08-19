import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { OptionGroup } from "~dtos/types/options.type";
import { SpeciesFeature } from "~dtos/types/species.type";
import FeatureHeaderLayout from "../../../FeatureHeaderLayout";
import { TogglableLayoutProps } from "../../../TogglableLayout";

interface Props extends TogglableLayoutProps {
  readonly feature: SpeciesFeature;
  readonly featuresText: SpecieModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly speciesName?: SpeciesName;
  readonly speciesText: SpeciesNameText;
  readonly displaySpeciesName?: boolean;
}

export default function SpecieFeatureHeader({
  feature,
  featuresText,
  optionsGroup = [],
  speciesName,
  speciesText,
  displaySpeciesName = false,
  onOpen,
  isOpen,
  isMissingValue,
}: Props) {
  const choicesAmount = optionsGroup.reduce(
    (total, group) => total + group.upgrades.times,
    0,
  );

  return (
    <FeatureHeaderLayout
      onOpen={onOpen}
      isOpen={isOpen}
      isMissingValue={isMissingValue}
      title={
        <>
          {featuresText.feats[feature.name]}
          {displaySpeciesName && speciesName
            ? ` (${speciesText[speciesName]})`
            : ""}
        </>
      }
      meta={
        choicesAmount > 0 && (
          <span>
            {choicesAmount} {featuresText.choices}
          </span>
        )
      }
    />
  );
}
