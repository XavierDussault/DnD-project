import ExpertiseIcon from "@/assets/icons/proficiencies/Expertise.svg?react";
import HalfProficientIcon from "@/assets/icons/proficiencies/HalfProficient.svg?react";
import ProficientIcon from "@/assets/icons/proficiencies/Proficient.svg?react";
import Tippy from "@/components/Base/Tippy";
import ProficiencyLevelText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ProficiencyLevelText";

import clsx from "clsx";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";

interface Props {
  readonly proficiencyLevel: ProficiencyLevel;
  readonly overrided: boolean;
  readonly className?: string;
  readonly text: ProficiencyLevelText;
}

export default function ProficiencyLevelIndicator({
  proficiencyLevel,
  overrided,
  className = "",
  text,
}: Props) {
  const styleClass = clsx([
    "inline-flex size-2.5 rounded-full",
    className,
    overrided && "text-[#1c9aef]",
  ]);

  const getProficiencyIndicator = () => {
    switch (proficiencyLevel) {
      case ProficiencyLevel.NOT_PROFICIENT:
        return <span className={`border border-dotted border-[#75838b] bg-white ${styleClass}`}></span>;
      case ProficiencyLevel.PROFICIENT:
        return <ProficientIcon className={styleClass} />;
      case ProficiencyLevel.HALF_PROFICIENT:
        return <HalfProficientIcon className={styleClass} />;
      case ProficiencyLevel.EXPERTISE:
        return <ExpertiseIcon className={styleClass} />;
      default:
        return null;
    }
  }

  return (
    <Tippy content={text[proficiencyLevel]}>
      {getProficiencyIndicator()}
    </Tippy>
  );


}
