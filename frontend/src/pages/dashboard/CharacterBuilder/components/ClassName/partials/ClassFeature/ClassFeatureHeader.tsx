import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { ClassLevel } from "~dtos/dto/character-dto";
import { Feature } from "~dtos/types/character-class.type";
import { OptionGroup } from "~dtos/types/options.type";
import FeatureHeaderLayout from "../../../FeatureHeaderLayout";
import { TogglableLayoutProps } from "../../../TogglableLayout";

interface Props extends TogglableLayoutProps {
  readonly feature: Feature;
  readonly classLevel: ClassLevel;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
}

export default function ClassFeatureHeader({
  feature,
  classLevel,
  text,
  optionsGroup = [],
  onOpen,
  isOpen,
  isMissingValue,
}: Props) {
  const choicesAmount = optionsGroup.reduce((total, group) => {
    const upgradeLevel = group.upgrades.level ?? 0;
    return upgradeLevel >= feature.level && upgradeLevel <= classLevel.level
      ? total + group.upgrades.times
      : total;
  }, 0);

  return (
    <FeatureHeaderLayout
      onOpen={onOpen}
      isOpen={isOpen}
      isMissingValue={isMissingValue}
      title={text.feats[feature.name]}
      meta={
        <>
          {choicesAmount > 0 && (
            <span className="after:px-1.25 after:py-0 after:content-['•']">
              {choicesAmount} {text.choices}
            </span>
          )}
          <span>
            {text.level} {feature.level}
          </span>
        </>
      }
    />
  );
}
