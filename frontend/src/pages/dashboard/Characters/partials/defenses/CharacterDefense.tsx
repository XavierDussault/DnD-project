import ImmunityIcon from "@/assets/icons/Immunity.svg?react";
import ResistanceIcon from "@/assets/icons/Resistance.svg?react";
import VulnerabilityIcon from "@/assets/icons/Vulnerability.svg?react";
import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { DefenseType } from "~dtos/enums/defense-type";
import { DefenseEntry } from "../../utils/defenseUtils";

interface Props {
  readonly type: DefenseType;
  readonly values: DefenseEntry[];
  readonly text: CharacterSheetText["defenses"];
}

export default function CharacterDefense({ type, values, text }: Props) {
  const renderDefenseIcon = () => {
    const className = "overflow-hidden mr-1 size-3";

    switch (type) {
      case DefenseType.IMMUNITY:
        return <ImmunityIcon className={className} />;
      case DefenseType.RESISTANCE:
        return <ResistanceIcon className={className} />;
      case DefenseType.VULNERABILITY:
        return <VulnerabilityIcon className={className} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-h-14.25 [&+&]:mt-0.75 overflow-hidden">
      <div className="flex leading-[1.2]">
        <span className="shrink-0">
          <Tippy content={type}>{renderDefenseIcon()}</Tippy>
        </span>
        <span className="min-w-0 flex-1 truncate">
          {values.length > 0
            ? values.map((entry, index) => (
                <span key={entry.key}>
                  <Tippy content={entry.sources.map((s) => s.name).join(", ")}>
                    {entry.label}
                    {index < values.length - 1 && ", "}
                  </Tippy>
                </span>
              ))
            : text.none}
        </span>
      </div>
    </div>
  );
}
