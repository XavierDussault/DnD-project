import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useEffect, useRef, useState } from "react";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { getFeatureSpellCost } from "../../utils/featureSpellUtils";
import {
  getNextPoolUsage,
  isSpellCastAtWill,
  SpellAvailability,
} from "../../utils/spellsUtils";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";

interface Props {
  readonly spellSource: SpellAttackSource;
  readonly spellLevel: number;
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

function getCastLabel(
  { spell, equipmentSpellConfig, featureSpellConfig }: SpellAttackSource,
  spellLevel: number,
  text: CharacterSheetText["spells"],
): string {
  if (equipmentSpellConfig?.cost) {
    return `${equipmentSpellConfig.cost} C`;
  }
  if (featureSpellConfig?.kind === "resource") {
    const cost = getFeatureSpellCost(featureSpellConfig, spell, spellLevel);
    return `${cost} ${text.ki}`;
  }
  return text.cast;
}

export default function SpellCastControl({
  spellSource,
  spellLevel,
  spellAvailability,
  spellcasting,
  pactMagic,
  onCast,
  onCastFromPool,
  text,
}: Props) {
  const { spell, equipmentSpellConfig, featureSpellConfig } = spellSource;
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

  const isAtWill = isSpellCastAtWill(spellSource);

  if (isAtWill || featureSpellConfig?.kind === "ritual") {
    return (
      <span className="mx-0.5 block rounded-sm text-center text-[8px] uppercase text-[#75838b]">
        {isAtWill ? text.atWill : text.ritual}
      </span>
    );
  }

  const usesSpellSlots = !equipmentSpellConfig && !featureSpellConfig;
  const showBothPools =
    usesSpellSlots && spellcasting.applicable && pactMagic.applicable;
  const showUpcastBadge =
    !equipmentSpellConfig?.targetLevel && spell.level < spellLevel;

  const handleCastButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const canCastBoth =
      usesSpellSlots && spellcasting.canCast && pactMagic.canCast;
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
    (!featureSpellConfig &&
      ((spellcasting.applicable && spellcasting.canCast) ||
        (pactMagic.applicable && pactMagic.canCast)));

  return (
    <div ref={containerRef} className="contents">
      <button
        type="button"
        disabled={!canCast}
        className="min-h-5.5 duration-50 inline-block w-full rounded-sm border border-transparent bg-theme-1 text-[8px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
        onClick={handleCastButtonClick}
      >
        <span>{getCastLabel(spellSource, spellLevel, text)}</span>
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
            className="min-h-5.5 p-1.25 duration-50 inline-block w-full rounded-sm border border-transparent bg-theme-1 text-[8px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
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
            className="min-h-5.5 p-1.25 duration-50 inline-block w-full rounded-sm border border-transparent bg-theme-1 text-[8px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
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
