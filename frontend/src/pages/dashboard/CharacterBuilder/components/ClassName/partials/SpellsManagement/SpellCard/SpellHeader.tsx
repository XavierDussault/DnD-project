import { SpellCardProps } from "./SpellCard";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { SpellSectionIds } from "../SpellManagementTabBody";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../../TogglableLayout";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import Concentration from "@/assets/icons/Concentration.svg";
import Ritual from "@/assets/icons/Ritual.svg";
import useScreenSize from "@/hooks/useScreenSize";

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
      className="relative size-6 cursor-pointer before:absolute before:-ml-5 before:block before:size-3.5 before:bg-charsheet-atlas-red before:bg-size-[50px_14px] before:content-[''] before:[background-position-x:-34px]"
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
      className={`min-w-10.75 bg-white border-[#96bf6b] text-[#96bf6b] text-[8px] min-[22px] p-1.25 border rounded-[3px] inline-block uppercase transition-all duration-50 hover:bg-white hover:text-[#96bf6b] hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]`}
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
      className={`min-w-10.75  border-[#96bf6b] text-[8px] min-h-5.5 p-1.25 border rounded-[3px] inline-block uppercase transition-all duration-50 hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]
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

    if ((!buttonText && sectionId !== SpellSectionIds.ADD_SPELL) || alwaysReady) {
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
      {isXSmallSize ? null :  (
        <img
          className="block h-auto mr-2"
          src={spell.school.imageUrl}
          alt={`Icon for the ${spell.school.name} school of magic`}
          width="32"
        />
      )}

      <div className="items-center flex gap-2 w-full leading-normal">
        <div>
          <span className="text-[#12181c] text-[13px] leading-none xs:leading-tight xs:text-[15px]">
            {HEADER_TEXT.names[spell.name]}
            {spell.concentration && (
              <div className="ml-1 inline-flex">
                <img
                  src={Concentration}
                  className="size-4 ml-1"
                  alt="Concentration"
                />
                <div className="inline-flex"></div>
              </div>
            )}
            {spell.ritual && (
              <div className="ml-1 inline-flex">
                <img src={Ritual} className="size-4 ml-1" alt="ritual" />
                <div className="inline-flex"></div>
              </div>
            )}
          </span>
          {spell.edition === 2014 && (
            <span className="ml-1 items-center bg-[#dcdfe1] text-[#12181c] rounded-xs inline-flex flex-row text-xs py-0 px-2 leading-none xs:leading-tight relative">
              {HEADER_TEXT.legacy}
            </span>
          )}

          <div className="inline-block"></div>
          <div className="text-[#75838b] hidden flex-wrap text-xs font-normal leading-4 overflow-hidden text-ellipsis sm:flex">
            <div> {HEADER_TEXT.level(spell.level)}</div>
            {spell.concentration && (
              <div className="before:content-['•'] before:p-1.5">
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
