import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import clsx from "clsx";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { DefenseCategory } from "~dtos/enums/defense-category";
import { DefenseEntry } from "../../utils/defenseUtils";
import ConditionIcon from "../ConditionIcon";
import DamageTypeIcon from "../DamageTypeIcon";

interface Props {
  readonly entry: DefenseEntry;
  readonly text: CharacterSheetText["defenses"];
}

export default function DefenseTypeEntry({ entry, text }: Props) {
  function renderIcon() {
    switch (entry.category) {
      case DefenseCategory.DAMAGE:
        return (
          <DamageTypeIcon
            damageType={entry.key as DamageType}
            text={text.damageTypeNames}
            className="ml-0.75 mr-0"
          />
        );
      case DefenseCategory.CONDITION:
        return (
          <Tippy
            content={text.conditionNames[entry.key as Condition]}
            className={clsx("ml-0.75 mr-0 inline-block size-4 align-top")}
          >
            <ConditionIcon
              condition={entry.key as Condition}
              className="size-5"
            />
          </Tippy>
        );
      case DefenseCategory.SPECIAL:
        return <></>;
    }
  }

  return (
    <div className="flex">
      <div className="w-7.5 font-roboto-condensed text-sm font-bold">
        <span>{renderIcon()}</span>
      </div>
      <div className="min-w-0 flex-1">
        <span>{entry.label}</span>
        <span className="ml-1.25">
          {entry.sources.map((source, sourceIndex) => {
            const isFirst = sourceIndex === 0;
            const isLast = sourceIndex === entry.sources.length - 1;

            return (
              <span
                key={`${entry.key}-${sourceIndex}`}
                className="inline-flex items-center"
              >
                {isFirst && "("}
                <span
                  className={clsx(
                    "inline-flex items-center",
                    source.className || "text-[#75838b]",
                  )}
                >
                  {source.name}
                  {source.requiresAttunement && (
                    <span className="ml-0.75 mr-0 inline-flex align-middle">
                      <AttunementIcon className="size-4" />
                    </span>
                  )}
                </span>
                {isLast ? ")" : <span className="mr-0.5">{", "}</span>}
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
}
