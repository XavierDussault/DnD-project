import useScreenSize from "@/hooks/useScreenSize";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../../TogglableLayout";
import { SpellSectionIds } from "../../../utils/spell-section-ids";
import ConcentrationIcon from "../ConcentrationIcon";
import RitualIcon from "../RitualIcon";
import { SpellCardProps } from "./SpellCard";

interface Props extends SpellCardProps, TogglableLayoutProps {
  readonly text: SpellCardText;
}

const DISABLED_BUTTON_CLASS =
  "disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none";

function getLearnButtonClass(mode: DisplayMode) {
  if (mode === DisplayMode.COMPACT) {
    return clsx(
      "min-w-10.75 min-h-5.5 p-1.25 duration-50 inline-block rounded-[3px] border border-theme-1 bg-white text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[inset_0_0_4px_2px_#e6e6e6]",
      DISABLED_BUTTON_CLASS,
    );
  }
  return clsx(
    "min-w-10.75 min-[22px] p-1.25 duration-50 inline-block rounded-[3px] border border-[#96bf6b] bg-white text-[8px] uppercase text-[#96bf6b] transition-all hover:bg-white hover:text-[#96bf6b] hover:shadow-[inset_0_0_4px_2px_#e6e6e6]",
    DISABLED_BUTTON_CLASS,
  );
}

function getTogglePrepareButtonClass(mode: DisplayMode, isAdded: boolean) {
  const base = clsx(
    "min-w-10.75 min-h-5.5 p-1.25 duration-50 inline-block rounded-[3px] border text-[8px] uppercase transition-all",
    DISABLED_BUTTON_CLASS,
  );

  if (mode === DisplayMode.COMPACT) {
    return clsx(
      base,
      "border-theme-1 hover:shadow-[inset_0_0_4px_2px_#e6e6e6]",
      isAdded
        ? "bg-theme-1 text-white hover:bg-[#9c2727] hover:text-white hover:shadow-[inset_0_0_10px_2px_#731d1d]"
        : "bg-white text-theme-1 hover:bg-white hover:text-theme-1",
    );
  }

  return clsx(
    base,
    "border-[#96bf6b] hover:shadow-[inset_0_0_4px_2px_#e6e6e6]",
    isAdded
      ? "bg-[#96bf6b] text-white hover:bg-[#96bf6b] hover:text-white"
      : "bg-white text-[#96bf6b] hover:bg-white hover:text-[#96bf6b]",
  );
}

function getDeleteButtonClass(mode: DisplayMode) {
  if (mode === DisplayMode.COMPACT) {
    return clsx(
      "min-w-10.75 min-h-5.5 p-1.25 duration-50 inline-block rounded-[3px] border border-theme-1 bg-theme-1 text-[8px] uppercase text-white transition-all hover:bg-[#9c2727] hover:text-white hover:shadow-[inset_0_0_10px_2px_#731d1d]",
      DISABLED_BUTTON_CLASS,
    );
  }
  return "before:bg-size-[50px_14px] relative size-6 cursor-pointer before:absolute before:-ml-5 before:block before:size-3.5 before:bg-charsheet-atlas-red before:content-[''] before:[background-position-x:-34px]";
}

// Pure, top-level: no longer counted against SpellHeader's complexity.
function getActionButtonText(
  spellcastingMethod: Props["spellcastingMethod"],
  spell: Props["spell"],
  sectionId: Props["sectionId"],
  headerText: SpellCardText["header"],
): string | null {
  if (spellcastingMethod === "learned") {
    return headerText.learn;
  }
  if (spellcastingMethod === "prepared") {
    return spell.level === 0 ? headerText.learn : headerText.prepare;
  }
  if (spellcastingMethod === "spellbook") {
    if (sectionId === SpellSectionIds.ADD_SPELL) {
      return headerText.learn;
    }
    if (
      sectionId === SpellSectionIds.SPELLBOOK ||
      sectionId === SpellSectionIds.KNOWN_SPELLS
    ) {
      return spell.level === 0 ? null : headerText.prepare;
    }
  }
  return null;
}

interface SpellActionButtonProps {
  readonly spell: Props["spell"];
  readonly headerText: SpellCardText["header"];
  readonly isAdded: boolean;
  readonly canLearn: Props["canLearn"];
  readonly spellcastingMethod: Props["spellcastingMethod"];
  readonly onLearnClicked: Props["onLearnClicked"];
  readonly onDeleteClicked: Props["onDeleteClicked"];
  readonly sectionId: Props["sectionId"];
  readonly alwaysReady: Props["alwaysReady"];
  readonly mode: DisplayMode;
}

// All the button-variant branching lives here now — its own complexity budget.
function SpellActionButton({
  spell,
  headerText,
  isAdded,
  canLearn,
  spellcastingMethod,
  onLearnClicked,
  onDeleteClicked,
  sectionId,
  alwaysReady,
  mode,
}: SpellActionButtonProps) {
  const buttonText = getActionButtonText(
    spellcastingMethod,
    spell,
    sectionId,
    headerText,
  );

  if ((!buttonText && sectionId !== SpellSectionIds.ADD_SPELL) || alwaysReady) {
    return null;
  }

  const handleDeleteClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onDeleteClicked(spell);
  };

  if (
    spellcastingMethod === "spellbook" &&
    sectionId !== SpellSectionIds.ADD_SPELL
  ) {
    return (
      <button
        type="button"
        className={getTogglePrepareButtonClass(mode, isAdded)}
        onClick={(e) => {
          e.stopPropagation();
          isAdded ? onDeleteClicked(spell) : onLearnClicked(spell);
        }}
        disabled={!canLearn && !isAdded}
      >
        {isAdded ? headerText.unprepare : buttonText}
      </button>
    );
  }

  if (isAdded) {
    return (
      <span
        className={getDeleteButtonClass(mode)}
        onClick={handleDeleteClick}
        onKeyDown={(e) => handleKeyboardEvent(e, () => handleDeleteClick(e))}
        tabIndex={0}
        role="button"
      >
        {headerText.remove}
      </span>
    );
  }

  return (
    <button
      type="button"
      className={getLearnButtonClass(mode)}
      onClick={(e) => {
        e.stopPropagation();
        onLearnClicked(spell);
      }}
      disabled={!canLearn}
    >
      {buttonText ?? headerText.learn}
    </button>
  );
}

interface SpellNameBadgesProps {
  readonly spell: Props["spell"];
  readonly mode: DisplayMode;
}

// The concentration/ritual icon markup only differs in spacing/size by mode.
function SpellNameBadges({ spell, mode }: SpellNameBadgesProps) {
  const wrapperClass =
    mode === DisplayMode.COMPACT ? "ml-0.75 inline-flex" : "ml-1 inline-flex";
  const iconClass = mode === DisplayMode.COMPACT ? "size-2.5" : "size-3";

  return (
    <>
      {spell.concentration && (
        <div className={wrapperClass}>
          <ConcentrationIcon className={iconClass} aria-hidden="true" />
          <div className="inline-flex"></div>
        </div>
      )}
      {spell.ritual && (
        <div className={wrapperClass}>
          <RitualIcon className={iconClass} aria-hidden="true" />
          <div className="inline-flex"></div>
        </div>
      )}
    </>
  );
}

interface SpellMetaProps {
  readonly spell: Props["spell"];
  readonly headerText: SpellCardText["header"];
  readonly mode: DisplayMode;
}

function SpellMeta({ spell, headerText, mode }: SpellMetaProps) {
  if (mode === DisplayMode.COMPACT) {
    return (
      <>
        <span className="text-[color-mix(in_srgb,#12181c_60%,transparent)]">
          {" "}
          {`(${headerText.level(spell.level)})`}
        </span>
        {spell.edition === 2014 && (
          <span className="text-[#75838b]">{` • ${headerText.legacy}`}</span>
        )}
      </>
    );
  }

  return (
    <>
      {spell.edition === 2014 && (
        <span className="rounded-xs relative ml-1 inline-flex flex-row items-center bg-[#dcdfe1] px-2 py-0 text-xs leading-none text-[#12181c] xs:leading-tight">
          {headerText.legacy}
        </span>
      )}
      <div className="inline-block"></div>
      <div className="hidden flex-wrap overflow-hidden text-ellipsis text-xs font-normal leading-4 text-[#75838b] sm:flex">
        <div> {headerText.level(spell.level)}</div>
        {spell.concentration && (
          <div className="before:p-1.5 before:content-['•']">
            {headerText.concentration}
          </div>
        )}
      </div>
    </>
  );
}

export default function SpellHeader({
  spell,
  text,
  isOpen,
  onOpen,
  isAdded = false,
  canLearn,
  spellcastingMethod,
  onLearnClicked,
  onDeleteClicked,
  sectionId,
  alwaysReady,
  mode = DisplayMode.REGULAR,
}: Props) {
  const HEADER_TEXT = text.header;
  const { isXSmallSize } = useScreenSize();
  const showSchoolIcon = mode === DisplayMode.REGULAR && !isXSmallSize;

  return (
    <TogglableLayout onOpen={onOpen} isOpen={isOpen} mode={mode}>
      {showSchoolIcon && (
        <img
          className="mr-2 block h-auto"
          src={spell.school.imageUrl}
          alt={`Icon for the ${spell.school.name} school of magic`}
          width="32"
        />
      )}
      <div
        className={clsx(
          "flex w-full items-center leading-normal",
          mode === DisplayMode.COMPACT ? "gap-1.25" : "gap-2",
        )}
      >
        <div>
          <span
            className={clsx(
              "leading-none text-[#12181c]",
              mode === DisplayMode.COMPACT
                ? "text-[13px]"
                : "text-[13px] xs:text-[15px] xs:leading-tight",
            )}
          >
            {HEADER_TEXT.names[spell.name]}
            <SpellNameBadges spell={spell} mode={mode} />
          </span>

          <SpellMeta spell={spell} headerText={HEADER_TEXT} mode={mode} />
        </div>

        <div className="ml-auto">
          <div className="text-xs">
            <SpellActionButton
              spell={spell}
              headerText={HEADER_TEXT}
              isAdded={isAdded}
              canLearn={canLearn}
              spellcastingMethod={spellcastingMethod}
              onLearnClicked={onLearnClicked}
              onDeleteClicked={onDeleteClicked}
              sectionId={sectionId}
              alwaysReady={alwaysReady}
              mode={mode}
            />
          </div>
        </div>
      </div>
    </TogglableLayout>
  );
}
