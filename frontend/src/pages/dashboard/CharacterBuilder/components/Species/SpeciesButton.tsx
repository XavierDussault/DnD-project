import { useTranslation } from "react-i18next";
import Lucide from "@/components/Base/Lucide";
import { SpecieCore } from "~dtos/constants/species/species";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { useCharacterSpecieContext } from "./partials/hooks/useCharacterSpecieContext";

interface Props {
  readonly specie: SpecieCore;
  readonly onClick: () => void;
  readonly isParent?: boolean;
  readonly isParentOpen?: boolean;
  readonly subSpeciesCount?: number;
}

function SpeciesButton({
  specie,
  onClick,
  isParent = false,
  isParentOpen = false,
  subSpeciesCount = 0,
}: Props) {
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "species.species",
  });

  const { referenceSpecies } = useCharacterSpecieContext();

  const isChosen = referenceSpecies?.name === specie.name;

  return (
    <button
      type="button"
      className={`flex max-h-none min-h-[3.313rem] w-full items-center gap-3.5 overflow-visible rounded-[10px] border border-[#dcdfe1] bg-white p-[10px] text-left ${
        isChosen ? "cursor-default" : "cursor-pointer"
      }`}
      aria-disabled="false"
      onClick={(e) => (isChosen ? e.preventDefault : onClick())}
    >
      <img
        src={specie.image}
        alt={`${specie.name} avatar`}
        className="size-10 rounded-sm"
      />
      <div>
        <header className="flex items-center">
          <h3
            className={`text-lg font-bold uppercase text-left ${
              isChosen ? "text-[#75838b] line-through" : ""
            }`}
          >
            {t(specie?.name ?? SpeciesName.HUMAN)}
            {subSpeciesCount > 1 && (
              <span className="text-[#75838b] font-normal ml-1">{`(${subSpeciesCount})`}</span>
            )}
          </h3>
        </header>
        <div className="m-0 text-xs leading-none">
          <span>
            {specie.source} ({specie.edition})
          </span>
        </div>
      </div>
      {!isChosen && (
        <Lucide
          icon="ChevronRight"
          strokeWidth={2}
          size={32}
          className={`ml-auto transition-all duration-200 ${
            isParent
              ? `text-[#a2acb2] ${isParentOpen ? "-rotate-90" : "rotate-90"}`
              : "text-[#4b8ed7]"
          }`}
        />
      )}
    </button>
  );
}
export default SpeciesButton;
