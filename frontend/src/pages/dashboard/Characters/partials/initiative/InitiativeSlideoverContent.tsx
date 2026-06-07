import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";

interface Props {
  readonly dexterityModifier: number;
  readonly text: CharacterSheetText["initiative"];
  readonly hasAdvantage?: boolean;
  readonly hasDisadvantage?: boolean;
}

export default function InitiativeSlideoverContent({
  dexterityModifier,
  text,
  hasAdvantage = false,
  hasDisadvantage = false,
}: Props) {
  const initiativeScore = 10 + dexterityModifier;
  const hasModifier = hasAdvantage !== hasDisadvantage;
  console.log( hasModifier, hasAdvantage, hasDisadvantage);


  return (
    <>
      <div className="my-2.5 border-y border-theme-1/60 py-2.5">
        <p className="mb-3.75 mx-0 mt-0">
          {text.slideover.scoreCalculationDescription}
        </p>
        <div>
          <span className="text-[#75838b]">
            {text.slideover.initiativeScore}:{" "}
          </span>
          <span className="font-roboto text-sm font-bold text-[#12181c]">{initiativeScore}</span>
        </div>
        <div
          className={
            hasModifier && hasAdvantage
              ? "font-bold text-[#12181c]"
              : "text-[#75838b]"
          }
        >
          <span>{`${text.slideover.withAdvantage} (+5): `}</span>
          <span className={ `font-roboto text-sm font-bold text-[#12181c]
            ${hasModifier && hasAdvantage
              ? "border-b-2 border-theme-1"
              : ""}
          `}>{initiativeScore + 5}</span>
        </div>
        <div
          className={
            hasModifier && hasDisadvantage
              ? "font-bold text-[#12181c]"
              : "text-[#75838b]"
          }
        >
          <span>{`${text.slideover.withDisadvantage} (-5): `}</span>
          <span className={ `font-roboto text-sm font-bold text-[#12181c]
            ${hasModifier && hasDisadvantage
              ? "border-b-2 border-theme-1"
              : ""}
          `}>{initiativeScore - 5}</span>
        </div>
      </div>
      <div>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.objective}</p>
        <p className="mb-3.75 mx-0 mt-0">{parse(text.slideover.surprise)}</p>
        <p className="mb-3.75 mx-0 mt-0">{parse(text.slideover.order)}</p>
        <p className="mb-3.75 mx-0 mt-0">{parse(text.slideover.ties)}</p>
        <hr />
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.replacementRule}</p>
      </div>
    </>
  );
}
