import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { ModifierEntry } from "../../utils/skillsUtils";
import RollModifier from "../skillStatus/RollModifier";

interface Props {
  readonly entry: ModifierEntry;
  readonly iconSize?: "sm" | "md" | "lg";
  readonly displaySource?: boolean;
}

export default function ModifierEntryRow({
  entry,
  iconSize = "md",
  displaySource = true,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const hasAdvantage = entry.effect === "advantage";
  const hasDisadvantage = entry.effect === "disadvantage";
  const bonus = entry.bonus;

  return (
    <div>
      <RollModifier
        hasAdvantage={hasAdvantage}
        hasDisadvantage={hasDisadvantage}
        bonus={bonus}
        lang={lang}
        className={clsx(
          "size-4.5 mt-0.5 inline-flex align-middle",
          iconSize === "sm" && "size-3.5! mt-0!",
          iconSize === "lg" && "size-5.5!",
        )}
      />
      <span className="ml-1 inline whitespace-pre-line">{entry.label}</span>
      {displaySource && entry.sources.length > 0 && (
        <span className="whitespace-nowrap">
          {" ("}
          {entry.sources.map((source, i) => (
            <span key={source.name}>
              {i > 0 && <span>, </span>}
              <span
                className={clsx("inline-flex items-center", source.className)}
              >
                {source.name}
                {source.requiresAttunement && (
                  <span className="ml-0.75 inline-flex align-middle">
                    <AttunementIcon className="size-4" />
                  </span>
                )}
              </span>
            </span>
          ))}
          {")"}
        </span>
      )}
    </div>
  );
}
