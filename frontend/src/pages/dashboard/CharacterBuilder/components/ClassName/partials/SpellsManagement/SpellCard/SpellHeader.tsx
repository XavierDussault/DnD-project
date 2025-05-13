import Lucide from "@/components/Base/Lucide";
import { SpellCardProps } from "./SpellCard";
import clsx from "clsx";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { SectionIds } from "../SpellManagementTabBody";

interface Props extends SpellCardProps {
  readonly text: SpellCardText;
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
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
  const handleEvents = () => {
    onOpen(!isOpen);
  };

  const HEADER_TEXT = text.header;

  const getButtonText = (): string | null => {
    if (spellcastingMethod === "learned") {
      return HEADER_TEXT.learn;
    }
    if (spellcastingMethod === "prepared") {
      return spell.level === 0 ? HEADER_TEXT.learn : HEADER_TEXT.prepare;
    }
    if (spellcastingMethod === "spellbook") {
      if (sectionId === SectionIds.ADD_SPELL) {
        return HEADER_TEXT.learn;
      }
      if (
        sectionId === SectionIds.SPELLBOOK ||
        sectionId === SectionIds.KNOWN_SPELLS
      ) {
        return spell.level === 0 ? null : HEADER_TEXT.prepare;
      }
    }
    return null;
  };

  const renderDeleteButton = () => (
    <span
      className="relative size-6 cursor-pointer before:absolute before:ml-[-20px] before:block before:size-3.5 before:bg-charsheet-atlas-red before:bg-[length:50px_14px] before:content-[''] before:[background-position-x:-34px]"
      onClick={(e) => {
        e.stopPropagation();
        onDeleteClicked(spell);
      }}
    >
      {HEADER_TEXT.remove}
    </span>
  );

  const renderLearnButton = (buttonText: string | null) => (
    <button
      className={`min-w-[43px] bg-white border-[#96bf6b] text-[#96bf6b] text-[8px] min-[22px] p-[5px] border rounded-[3px] inline-block uppercase transition-all duration-[50ms] hover:bg-white hover:text-[#96bf6b] hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]`}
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
      className={`min-w-[43px]  border-[#96bf6b] text-[8px] min-[22px] p-[5px] border rounded-[3px] inline-block uppercase transition-all duration-[50ms]  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]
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
      {!isAdded ? buttonText : HEADER_TEXT.unprepare}
    </button>
  );

  const renderSpellActionButton = () => {
    const buttonText = getButtonText();

    if ((!buttonText && sectionId !== SectionIds.ADD_SPELL) || alwaysReady) {
      return null;
    }

    if (
      spellcastingMethod === "spellbook" &&
      sectionId !== SectionIds.ADD_SPELL
    ) {
      return renderTogglePrepareButton(buttonText);
    }

    return isAdded ? renderDeleteButton() : renderLearnButton(buttonText);
  };

  return (
    <div
      aria-checked={isOpen}
      role="switch"
      tabIndex={0}
      className={clsx([
        "gap-2 text-[15px] font-medium select-none text-left list-none h-[65px] bg-clip-border p-4 relative z-[2] flex cursor-pointer items-center bg-paper-white bg-[length:100%_65px] transition-[background-image] duration-200 hover:bg-old-paper",
        "[&.open]:bg-old-paper [&.open]:duration-100",
        { open: isOpen },
      ])}
      onClick={handleEvents}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, handleEvents);
      }}
    >
      <img
        className="block h-auto"
        src={spell.school.imageUrl}
        alt={`Icon for the ${spell.school.name} school of magic`}
        width="32"
      />
      <div className="items-center flex gap-2 w-full leading-normal">
        <div>
          <span className="text-[#12181c] text-[13px] xs:text-[15px]">
            {HEADER_TEXT.names[spell.name]}
            {spell.concentration && (
              <div className="ml-1 inline-flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 19.73 21.49"
                  className="size-4 ml-1"
                >
                  <rect
                    fill="#242528"
                    x="2.95"
                    y="2.95"
                    width="15"
                    height="15"
                    transform="translate(-4.18 10.09) rotate(-45)"
                  ></rect>
                  <path
                    fill="#fff"
                    d="M12.53,10.92v0A2.44,2.44,0,0,1,12,12.71a2.19,2.19,0,0,1-1.67.6,2.35,2.35,0,0,1-1.76-.68,2.63,2.63,0,0,1-.66-1.92V8.59a2.7,2.7,0,0,1,.64-1.92A2.23,2.23,0,0,1,10.24,6,2.26,2.26,0,0,1,12,6.6a2.56,2.56,0,0,1,.6,1.79v0H11.2a1.66,1.66,0,0,0-.19-1,.88.88,0,0,0-.77-.31.82.82,0,0,0-.72.37,2,2,0,0,0-.25,1.11v2.14a1.91,1.91,0,0,0,.27,1.12.9.9,0,0,0,.78.37.79.79,0,0,0,.7-.29,1.73,1.73,0,0,0,.17-1Z"
                  ></path>
                </svg>
                <div className="inline-flex"></div>
              </div>
            )}
            {spell.ritual && (
              <div className="ml-1 inline-flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 12.17 14.83"
                  className="size-4 ml-1"
                >
                  <path
                    fill="#242528"
                    d="M3,0H1.22A1.23,1.23,0,0,0,0,1.24V13.6a1.23,1.23,0,0,0,1.22,1.24H11.41a.77.77,0,0,0,.76-.77c0-.43-.34-1-.76-1H2.13c-.33,0-.61,0-.61-.34s.27-1,.61-1H11a1.23,1.23,0,0,0,1.22-1.24V1.24A1.23,1.23,0,0,0,11,0H3.08"
                  ></path>
                  <path
                    fill="#fff"
                    d="M4.35,2.23A11.66,11.66,0,0,1,6.2,2.09a3.12,3.12,0,0,1,2.08.54A1.7,1.7,0,0,1,8.86,4,1.8,1.8,0,0,1,7.64,5.67v0A1.72,1.72,0,0,1,8.58,7a13.32,13.32,0,0,0,.53,1.88H7.84a9.62,9.62,0,0,1-.45-1.59c-.19-.88-.51-1.16-1.21-1.18H5.57V8.88H4.35Zm1.22,3H6.3c.83,0,1.35-.44,1.35-1.11S7.12,3,6.33,3a3.53,3.53,0,0,0-.76.06Z"
                  ></path>
                </svg>
                <div className="inline-flex"></div>
              </div>
            )}
          </span>
          {spell.edition === 2014 && (
            <span className="ml-1 items-center bg-[#dcdfe1] text-[#12181c] rounded-sm inline-flex flex-row text-xs py-0 px-2 relative">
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
        <Lucide
          icon="ChevronDown"
          strokeWidth={2}
          size={28}
          className={`ml-[5px] cursor-pointer transition-all duration-200 ${
            !isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
    </div>
  );
}
