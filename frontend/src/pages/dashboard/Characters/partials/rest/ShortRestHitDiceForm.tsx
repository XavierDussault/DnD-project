import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import DelayedActionButton from "@/pages/dashboard/CharacterBuilder/components/DelayedActionButton";
import { useState } from "react";
import { CLASSES } from "~dtos/constants/classes/character-class";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { RestType } from "~dtos/enums/rest-type";
import useCharacterRest from "../../hooks/useCharacterRest";
import { useCharacterSheetSlideover } from "../slideover/useCharacterSheetSlideover";
import ShortRestHitDieSection, {
  type ClassHitDie,
} from "./ShortRestHitDieSection";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly maxHitPoints: number;
  readonly actionText: CharacterSheetText["actions"];
  readonly text: RestText;
}

interface ClassSelection {
  readonly count: number;
  readonly healing?: number;
}

function getHealingBounds(
  hitDie: number,
  count: number,
  constitutionModifier: number,
) {
  const constitutionTotal = count * constitutionModifier;
  const minimum = Math.max(0, constitutionTotal);
  return {
    minimum,
    inputMinimum: Math.max(0, constitutionTotal + count),
    maximum: Math.max(minimum, count * hitDie + constitutionTotal),
    constitutionTotal,
  };
}

export default function ShortRestHitDiceForm({
  character,
  characterSheet,
  equippedItems,
  maxHitPoints,
  actionText,
  text,
}: Props) {
  const constitutionModifier = getAbilityScoreModifier(
    Ability.CONSTITUTION,
    character.abilityScores,
    equippedItems,
  );
  const classHitDice: ClassHitDie[] = character.classes.flatMap(
    ({ name, level }) => {
      const die = CLASSES.find((characterClass) => characterClass.type === name)
        ?.hitDie;
      return die ? [{ className: name, level, die }] : [];
    },
  );
  const spentByClass = new Map(
    (character.hitDiceUsed ?? []).map(({ className, count }) => [
      className,
      count,
    ]),
  );
  const [selectionByClass, setSelectionByClass] = useState<
    Partial<Record<ClassName, ClassSelection>>
  >({});
  const { takeRest, isPending } = useCharacterRest(
    character.id,
    characterSheet.id,
  );
  const { closeSlider } = useCharacterSheetSlideover();

  const updateSelection = (
    className: ClassName,
    update: Partial<ClassSelection>,
  ) => {
    setSelectionByClass((previous) => ({
      ...previous,
      [className]: { ...previous[className], ...update },
    }));
  };

  const selectedDice = classHitDice
    .map(({ className, level }) => {
      const spent = Math.min(spentByClass.get(className) ?? 0, level);
      return {
        className,
        count: Math.min(selectionByClass[className]?.count ?? 0, level - spent),
      };
    })
    .filter(({ count }) => count > 0);
  const canSubmit =
    !isPending &&
    selectedDice.every(
      ({ className }) => selectionByClass[className]?.healing !== undefined,
    );

  const submitRest = () => {
    if (!canSubmit) {
      return;
    }
    const hitPointsRecovered = selectedDice.reduce(
      (total, { className }) =>
        total + (selectionByClass[className]?.healing ?? 0),
      0,
    );
    takeRest(
      {
        restType: RestType.SHORT,
        hitDiceUsed: selectedDice,
        hitPointsRecovered,
        maxHitPoints,
      },
      { onSuccess: closeSlider },
    );
  };

  return (
    <div className="my-6.25">
      <div className="space-y-4">
        {classHitDice.map((classHitDie) => {
          const { className, die, level } = classHitDie;
          const spent = Math.min(spentByClass.get(className) ?? 0, level);
          const selectedCount = Math.min(
            selectionByClass[className]?.count ?? 0,
            level - spent,
          );
          const bounds = getHealingBounds(
            die,
            selectedCount,
            constitutionModifier,
          );
          const toggleHitDie = (index: number) => {
            if (index < spent) {
              return;
            }
            const nextCount =
              index - spent < selectedCount ? index - spent : index - spent + 1;
            updateSelection(className, {
              count: nextCount,
              healing: undefined,
            });
          };
          const rollHealing = () => {
            const diceTotal = Array.from(
              { length: selectedCount },
              () => Math.floor(Math.random() * die) + 1,
            ).reduce((total, roll) => total + roll, 0);
            updateSelection(className, {
              healing: Math.min(
                bounds.maximum,
                Math.max(bounds.minimum, diceTotal + bounds.constitutionTotal),
              ),
            });
          };
          const setHealingValue = (value: string) => {
            if (value === "") {
              updateSelection(className, { healing: undefined });
              return;
            }
            const parsedValue = Number(value);
            if (!Number.isFinite(parsedValue)) {
              return;
            }
            updateSelection(className, {
              healing: Math.min(
                bounds.maximum,
                Math.max(bounds.minimum, parsedValue),
              ),
            });
          };

          return (
            <ShortRestHitDieSection
              key={className}
              classHitDie={classHitDie}
              spentHitDice={spent}
              selectedHitDice={selectedCount}
              classNames={actionText.classNames}
              constitutionModifier={constitutionModifier}
              healing={selectionByClass[className]?.healing}
              healingMinimum={bounds.inputMinimum}
              healingMaximum={bounds.maximum}
              text={text.short}
              onHitDieToggle={toggleHitDie}
              onRollHealing={rollHealing}
              onHealingChange={setHealingValue}
            />
          );
        })}
      </div>

      <div className="mt-6.25 flex justify-center gap-2.5">
        <DelayedActionButton
          text={{
            baseText: text.short.takeRest,
            confirm: text.confirm,
          }}
          onConfirm={submitRest}
          className="gap-1.25 py-2.25 duration-50 px-3.75 inline-flex items-center rounded-sm border border-theme-1 bg-theme-1 text-[10px] uppercase leading-none tracking-normal text-white transition-all hover:bg-[color-mix(in_srgb,#C53131,#232b2f_20%)] hover:text-white"
          disabled={!canSubmit}
        />
        <button
          type="button"
          disabled={isPending}
          onClick={() => setSelectionByClass({})}
          className="gap-2.25 py-2.25 duration-50 px-3.75 inline-flex items-center rounded-sm border border-theme-1 bg-white text-[10px] uppercase leading-none tracking-normal text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
        >
          {text.short.reset}
        </button>
      </div>
    </div>
  );
}
