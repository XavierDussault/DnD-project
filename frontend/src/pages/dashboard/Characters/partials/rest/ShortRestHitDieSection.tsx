import FormInput from "@/components/Base/Form/FormInput";
import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import type CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import DamageTypeIcon from "../DamageTypeIcon";

export type ClassHitDie = {
  className: ClassName;
  level: number;
  die: number;
};

interface Props {
  readonly classHitDie: ClassHitDie;
  readonly spentHitDice: number;
  readonly selectedHitDice: number;
  readonly classNames: CharacterSheetText["actions"]["classNames"];
  readonly constitutionModifier: number;
  readonly healing?: number;
  readonly healingMinimum: number;
  readonly healingMaximum: number;
  readonly text: RestText["short"];
  readonly onHitDieToggle: (index: number) => void;
  readonly onRollHealing: () => void;
  readonly onHealingChange: (value: string) => void;
}

function formatModifier(value: number) {
  return value >= 0 ? `+${value}` : `${value}`;
}

export default function ShortRestHitDieSection({
  classHitDie,
  spentHitDice,
  selectedHitDice,
  classNames,
  constitutionModifier,
  healing,
  healingMinimum,
  healingMaximum,
  text,
  onHitDieToggle,
  onRollHealing,
  onHealingChange,
}: Props) {
  const classLabel = classNames[classHitDie.className] ?? classHitDie.className;
  const count = spentHitDice + selectedHitDice;
  const constitutionTotal = selectedHitDice * constitutionModifier;

  return (
    <div className="border-t border-[#d8d8d8] pt-3 first:border-0 first:pt-0">
      <div className="font-roboto-condensed text-sm">
        <span className="mr-1.25 text-base font-bold uppercase">
          {classLabel}
        </span>
        {`${text.hitDie.replace(
          "{value}",
          `1d${classHitDie.die}${formatModifier(constitutionModifier)}`,
        )} • ${text.total.replace("{value}", classHitDie.level.toString())}`}
      </div>
      <div className="max-w-80/100 justify-left m-auto flex flex-wrap">
        {Array.from({ length: classHitDie.level }).map((_, index) => {
          const isSpent = index < spentHitDice;
          const isSelected = index < count;
          return (
            <button
              key={`${classHitDie.className}-${index}`}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              aria-label={`${classLabel} ${index + 1}`}
              disabled={isSpent}
              onClick={() => onHitDieToggle(index)}
              className={`m-0.5 size-5 min-w-5 cursor-pointer border border-[#d8d8d8] bg-white ${
                isSelected
                  ? "before:mx-auto before:mb-0 before:block before:size-3 before:bg-[#c5313167]"
                  : "bg-white"
              } ${
                isSpent
                  ? "before:bg-[#c53131]! cursor-not-allowed before:mx-auto before:mb-0 before:block before:size-3"
                  : "cursor-pointer"
              }`}
            ></button>
          );
        })}
      </div>
      {selectedHitDice > 0 && (
        <div className="mt-2.5 flex justify-center gap-2 text-base">
          <button
            type="button"
            className="rounded border border-theme-1 p-2.5 py-1"
            onClick={onRollHealing}
          >
            <span className="items-center text-center font-bold">
              {`${selectedHitDice}d${classHitDie.die}${formatModifier(
                constitutionTotal,
              )}`}
              <DamageTypeIcon
                damageType={DamageType.HEALING}
                text={text.damageTypes}
                className="ml-0.75 size-3.5! align-middle! mr-0 inline-block"
              />
            </span>
          </button>
          <FormInput
            name={`healing-${classHitDie.className}`}
            className="w-24"
            type="number"
            min={healingMinimum}
            max={healingMaximum}
            step={1}
            value={healing ?? ""}
            onChange={(event) => onHealingChange(event.currentTarget.value)}
          />
        </div>
      )}
    </div>
  );
}
