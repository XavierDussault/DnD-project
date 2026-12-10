import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import RollModifier from "./RollModifier";

interface Props {
  readonly hasAdvantage: boolean;
  readonly label?: string | null;
  readonly source: string;
  readonly sourceClassName?: string;
  readonly iconSize?: "sm" | "md" | "lg";
  readonly displaySource: boolean;
  readonly bonus?: number;
  readonly sourceRequiresAttunement?: boolean;
}

export default function SkillModifierRow({
  hasAdvantage,
  label,
  source,
  sourceClassName,
  iconSize = "md",
  displaySource = true,
  bonus,
  sourceRequiresAttunement,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  return (
    <div>
      <RollModifier
        hasAdvantage={hasAdvantage}
        hasDisadvantage={!hasAdvantage}
        bonus={bonus}
        lang={lang}
        className={clsx(
          "size-4.5 mt-0.5 inline-flex align-middle",
          iconSize === "sm" && "size-3.5!",
          iconSize === "lg" && "size-5.5!",
        )}
      />
      {label && <span className="ml-1 inline">{label}</span>}
      {displaySource && (
        <span className="ml-1.25 whitespace-nowrap">
          {label ? " (" : "("}
          <span className={clsx("inline-flex items-center", sourceClassName)}>
            {source}
            {sourceRequiresAttunement && (
              <span className="ml-0.75 inline-flex align-middle">
                <AttunementIcon className="size-4" />
              </span>
            )}
          </span>
          {")"}
        </span>
      )}
    </div>
  );
}
