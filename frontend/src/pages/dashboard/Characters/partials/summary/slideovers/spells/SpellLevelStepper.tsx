import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import clsx from "clsx";

const STEPPER_BUTTON_CLASS = clsx(
  "duration-50 min-h-5.5 inline-block cursor-pointer rounded-[3px] border border-transparent bg-theme-1 p-1 font-roboto text-[8px] uppercase text-white transition-all",
  "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
);

interface Props {
  readonly spellLevel: number;
  readonly minLevel: number;
  readonly maxLevel: number;
  readonly canChangeLevel: boolean;
  readonly onLevelChange: (level: number) => void;
  readonly text: SpellCardText["description"]["spellCasting"];
}

export default function SpellLevelStepper({
  spellLevel,
  minLevel,
  maxLevel,
  canChangeLevel,
  onLevelChange,
  text,
}: Props) {
  const stepTo = (level: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onLevelChange(level);
  };

  return (
    <div className="pl-1.25 flex items-center">
      <span className="mr-1.25 font-roboto-condensed font-bold uppercase">
        {text.levelLabel}
      </span>
      {canChangeLevel && (
        <button
          type="button"
          className={clsx(
            STEPPER_BUTTON_CLASS,
            "before:bg-size-[auto_12px] before:bg-position-[-13px_0] before:block before:size-3 before:bg-plus-minus-white before:bg-no-repeat",
          )}
          onClick={stepTo(spellLevel - 1)}
          disabled={spellLevel === minLevel}
        >
          <span></span>
        </button>
      )}
      <div className="w-7.5 text-center">{text.level(spellLevel)}</div>
      {canChangeLevel && (
        <button
          type="button"
          className={clsx(
            STEPPER_BUTTON_CLASS,
            "before:bg-size-[auto_12px] before:bg-position-[0_0] before:block before:size-3 before:bg-plus-minus-white before:bg-no-repeat",
          )}
          onClick={stepTo(spellLevel + 1)}
          disabled={spellLevel === maxLevel}
        >
          <span></span>
        </button>
      )}
    </div>
  );
}
