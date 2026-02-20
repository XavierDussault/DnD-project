import Concentration from "@/assets/icons/Concentration.svg?react";
import Ritual from "@/assets/icons/Ritual.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../../TogglableLayout";
import { SpellSectionIds } from "../../../utils/spell-section-ids";
import { SpellCardProps } from "./SpellCard";

interface Props extends SpellCardProps, TogglableLayoutProps {
  readonly text: SpellCardText;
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
}: Props) {
  const HEADER_TEXT = text.header;

  const { isXSmallSize } = useScreenSize();

  const getButtonText = (): string | null => {
    if (spellcastingMethod === "learned") {
      return HEADER_TEXT.learn;
    }
    if (spellcastingMethod === "prepared") {
      return spell.level === 0 ? HEADER_TEXT.learn : HEADER_TEXT.prepare;
    }
    if (spellcastingMethod === "spellbook") {
      if (sectionId === SpellSectionIds.ADD_SPELL) {
        return HEADER_TEXT.learn;
      }
      if (
        sectionId === SpellSectionIds.SPELLBOOK ||
        sectionId === SpellSectionIds.KNOWN_SPELLS
      ) {
        return spell.level === 0 ? null : HEADER_TEXT.prepare;
      }
    }
    return null;
  };

  const renderDeleteButton = () => (
    <span
      className="before:bg-size-[50px_14px] relative size-6 cursor-pointer before:absolute before:-ml-5 before:block before:size-3.5 before:bg-charsheet-atlas-red before:content-[''] before:[background-position-x:-34px]"
      onClick={(e) => {
        e.stopPropagation();
        onDeleteClicked(spell);
      }}
      onKeyDown={(e) =>
        handleKeyboardEvent(e, () => {
          e.stopPropagation();
          onDeleteClicked(spell);
        })
      }
      tabIndex={0}
      role="button"
    >
      {HEADER_TEXT.remove}
    </span>
  );

  const renderLearnButton = (buttonText: string | null) => (
    <button
      className={`min-w-10.75 min-[22px] p-1.25 duration-50 inline-block rounded-[3px] border border-[#96bf6b] bg-white text-[8px] uppercase text-[#96bf6b] transition-all hover:bg-white hover:text-[#96bf6b] hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none`}
      onClick={(e) => {
        e.stopPropagation();
        onLearnClicked(spell);
      }}
      disabled={!canLearn}
    >
      {buttonText ?? HEADER_TEXT.learn}
    </button>
  );

  const renderTogglePrepareButton = (buttonText: string | null) => (
    <button
      className={`min-w-10.75 min-h-5.5 p-1.25 duration-50 inline-block rounded-[3px] border border-[#96bf6b] text-[8px] uppercase transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none
        ${
          isAdded
            ? "bg-[#96bf6b] text-white hover:bg-[#96bf6b] hover:text-white"
            : "bg-white text-[#96bf6b] hover:bg-white hover:text-[#96bf6b]"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        isAdded ? onDeleteClicked(spell) : onLearnClicked(spell);
      }}
      disabled={!canLearn && !isAdded}
    >
      {isAdded ? HEADER_TEXT.unprepare : buttonText}
    </button>
  );

  const renderSpellActionButton = () => {
    const buttonText = getButtonText();

    if (
      (!buttonText && sectionId !== SpellSectionIds.ADD_SPELL) ||
      alwaysReady
    ) {
      return null;
    }

    if (
      spellcastingMethod === "spellbook" &&
      sectionId !== SpellSectionIds.ADD_SPELL
    ) {
      return renderTogglePrepareButton(buttonText);
    }

    return isAdded ? renderDeleteButton() : renderLearnButton(buttonText);
  };

  return (
    <TogglableLayout onOpen={onOpen} isOpen={isOpen}>
      {isXSmallSize ? null : (
        <img
          className="mr-2 block h-auto"
          src={spell.school.imageUrl}
          alt={`Icon for the ${spell.school.name} school of magic`}
          width="32"
        />
      )}

      <div className="flex w-full items-center gap-2 leading-normal">
        <div>
          <span className="text-[13px] leading-none text-[#12181c] xs:text-[15px] xs:leading-tight">
            {HEADER_TEXT.names[spell.name]}
            {spell.concentration && (
              <div className="ml-1 inline-flex">
                <Concentration className="ml-1 size-4" aria-hidden="true" />
                <div className="inline-flex"></div>
              </div>
            )}
            {spell.ritual && (
              <div className="ml-1 inline-flex">
                <Ritual className="ml-1 size-4" aria-hidden="true" />
                <div className="inline-flex"></div>
              </div>
            )}
          </span>
          {spell.edition === 2014 && (
            <span className="rounded-xs relative ml-1 inline-flex flex-row items-center bg-[#dcdfe1] px-2 py-0 text-xs leading-none text-[#12181c] xs:leading-tight">
              {HEADER_TEXT.legacy}
            </span>
          )}

          <div className="inline-block"></div>
          <div className="hidden flex-wrap overflow-hidden text-ellipsis text-xs font-normal leading-4 text-[#75838b] sm:flex">
            <div> {HEADER_TEXT.level(spell.level)}</div>
            {spell.concentration && (
              <div className="before:p-1.5 before:content-['•']">
                {HEADER_TEXT.concentration}
              </div>
            )}
          </div>
        </div>
        <div className="ml-auto">
          <div className="text-xs">{renderSpellActionButton()}</div>
        </div>
      </div>
    </TogglableLayout>
  );
}
