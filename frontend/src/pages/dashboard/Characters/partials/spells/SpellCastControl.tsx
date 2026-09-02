import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useEffect, useRef, useState } from "react";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import Spell from "~dtos/types/spell.type";
import { getNextPoolUsage, SpellAvailability } from "../../utils/spellsUtils";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";

interface Props {
  readonly spell: Spell;
  readonly spellLevel: number;
  readonly equipmentSpellConfig: SpellAttackSource["equipmentSpellConfig"];
  readonly spellAvailability: SpellAvailability;
  readonly spellcasting: SpellAvailability;
  readonly pactMagic: SpellAvailability;
  readonly onCastFromPool: (
    poolType: SpellSlotPoolType,
    usedSlots: number,
  ) => void;
  readonly onCast: () => void;
  readonly text: CharacterSheetText["spells"];
}

export default function SpellCastControl({
  spell,
  spellLevel,
  equipmentSpellConfig,
  spellAvailability,
  spellcasting,
  pactMagic,
  onCast,
  onCastFromPool,
  text,
}: Props) {
  const [showPoolsOptions, setShowPoolsOptions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showPoolsOptions) {
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowPoolsOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPoolsOptions]);

  if (spellLevel === 0 || equipmentSpellConfig?.cost === 0) {
    return (
      <span className="mx-0.5 block rounded-[3px] text-center text-[8px] uppercase text-[#75838b]">
        {text.atWill}
      </span>
    );
  }

  const showBothPools =
    !equipmentSpellConfig && spellcasting.applicable && pactMagic.applicable;
  const showUpcastBadge =
    !equipmentSpellConfig?.targetLevel && spell.level < spellLevel;

  const handleCastButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const canCastBoth = spellcasting.canCast && pactMagic.canCast;
    setShowPoolsOptions(canCastBoth);
    if (!canCastBoth) {
      onCast();
    }
  };

  const handleCastFromPool = (
    e: React.MouseEvent<HTMLButtonElement>,
    poolType: SpellSlotPoolType,
    pool: SpellAvailability,
  ) => {
    e.stopPropagation();
    e.preventDefault();
    onCastFromPool(poolType, getNextPoolUsage(pool));
    setShowPoolsOptions(false);
  };

  const canCast =
    (spellAvailability.applicable && spellAvailability.canCast) ||
    (spellcasting.applicable && spellcasting.canCast) ||
    (pactMagic.applicable && pactMagic.canCast);

  return (
    <div ref={containerRef} className="contents">
      <button
        type="button"
        disabled={!canCast}
        className="min-h-5.5 duration-50 inline-block w-full rounded-[3px] border border-transparent bg-theme-1 text-[8px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
        onClick={handleCastButtonClick}
      >
        <span>
          {equipmentSpellConfig?.cost
            ? `${equipmentSpellConfig.cost} C`
            : text.cast}
        </span>
        {showUpcastBadge && (
          <span className="absolute -top-2 left-px right-0 flex">
            <span className="rounded-xs px-0.75 flex items-start border border-[hsla(0,0%,100%,0.5)] bg-[#1c9aef] py-px text-[8px] leading-none text-white">
              <span>{spell.level}</span>
              <span className="text-[6px]">
                {text.spellCard.description.spellCasting
                  .level(spell.level)
                  .slice(1)}
              </span>
            </span>
          </span>
        )}
      </button>
      {showBothPools && showPoolsOptions && (
        <div className="gap-1.25 before:z-2 absolute left-full top-1/2 z-10 ml-px flex -translate-y-1/2 whitespace-nowrap border border-[#cccccc] bg-white p-1.5 shadow-[0_0_2px_2px_rgba(0,0,0,0.1)] before:absolute before:right-full before:top-1/2 before:block before:size-0 before:-translate-y-1/2 before:border-y-[6px] before:border-r-[7px] before:border-y-transparent before:border-r-white">
          <button
            type="button"
            disabled={!spellcasting.canCast}
            className="min-h-5.5 p-1.25 duration-50 inline-block w-full rounded-[3px] border border-transparent bg-theme-1 text-[8px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
            onClick={(e) => {
              handleCastFromPool(
                e,
                SpellSlotPoolType.SPELLCASTING,
                spellcasting,
              );
            }}
          >
            <span>{text.spells}</span>
          </button>
          <button
            type="button"
            disabled={!pactMagic.canCast}
            className="min-h-5.5 p-1.25 duration-50 inline-block w-full rounded-[3px] border border-transparent bg-theme-1 text-[8px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
            onClick={(e) => {
              handleCastFromPool(e, SpellSlotPoolType.PACT_MAGIC, pactMagic);
            }}
          >
            <span>{text.pact}</span>
          </button>
        </div>
      )}
    </div>
  );
}
