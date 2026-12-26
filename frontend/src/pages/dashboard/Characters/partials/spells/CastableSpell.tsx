import Tippy from "@/components/Base/Tippy";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useCallback, useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { formatDamage } from "../../utils/attackFormatUtils";
import {
  getDisplayedCharges,
  getNextPoolUsage,
  getSpellSaveDc,
  resolveSpellDamageBonus,
  SpellAvailability,
} from "../../utils/spellsUtils";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";
import BonusDisplay from "../summary/BonusDisplay";
import DamageButton, { DamageEntry } from "../summary/DamageButton";
import { DistanceValue, EmptyRangeValue } from "../summary/DistanceValue";
import SpellNotes from "../summary/SpellNotes";
import { useSpellSlideover } from "../summary/slideovers/spells/useSpellSlideover";
import SpellCastControl from "./SpellCastControl";
import SpellIdentity from "./SpellIdentity";
import { useCastFromItem } from "./hooks/useCastFromItem";
import { useSpellSourceAvailability } from "./hooks/useSpellAvailability";
import { useSpellCastingModifier } from "./hooks/useSpellCastingModifier";
import { useSpellScaling } from "./hooks/useSpellScaling";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly spellSource: SpellAttackSource;
  readonly characterLevel: number;
  readonly spellLevel: number;
  readonly spellcasting: SpellAvailability;
  readonly pactMagic: SpellAvailability;
  readonly onCastFromPool: (
    poolType: SpellSlotPoolType,
    usedSlots: number,
  ) => void;
  readonly onCastFeatureSpell: (
    spellSource: SpellAttackSource,
    availability: SpellAvailability,
  ) => void;
  readonly text: CharacterSheetText["spells"];
  readonly lang: string;
}

export default function CastableSpell({
  character,
  equippedItems,
  spellSource,
  characterLevel,
  spellLevel,
  spellcasting,
  pactMagic,
  onCastFromPool,
  onCastFeatureSpell,
  text,
  lang,
}: Props) {
  const { isSmallSize } = useScreenSize();
  const {
    spell,
    className,
    fixedAttack,
    equipmentSpellConfig,
    featureSpellConfig,
  } = spellSource;

  const spellAvailability = useSpellSourceAvailability(
    spellSource,
    character,
    equippedItems,
    spellLevel,
    pactMagic,
  );

  const castFromItem = useCastFromItem(
    character,
    equipmentSpellConfig,
    spellAvailability,
  );

  const castSpell = useCallback(() => {
    if (equipmentSpellConfig?.cost) {
      castFromItem();
      return;
    }
    if (featureSpellConfig) {
      onCastFeatureSpell(spellSource, spellAvailability);
      return;
    }
    const poolType = spellcasting.canCast
      ? SpellSlotPoolType.SPELLCASTING
      : SpellSlotPoolType.PACT_MAGIC;
    const pool =
      poolType === SpellSlotPoolType.SPELLCASTING ? spellcasting : pactMagic;
    onCastFromPool(poolType, getNextPoolUsage(pool));
  }, [
    equipmentSpellConfig,
    featureSpellConfig,
    spellSource,
    spellAvailability,
    castFromItem,
    onCastFeatureSpell,
    onCastFromPool,
    spellcasting,
    pactMagic,
  ]);

  const spellCastingModifier = useSpellCastingModifier(
    character,
    equippedItems,
    className,
    fixedAttack,
    spell.edition,
  );

  const { damage: scaledDamage, damageBonus: scaledDamageBonus } =
    useSpellScaling(spell, characterLevel, spellLevel);

  const bonus = useMemo(() => {
    if (
      fixedAttack?.toHitBonus !== undefined &&
      !fixedAttack.useSpellcastingModifier
    ) {
      return { mode: "attack" as const, value: fixedAttack.toHitBonus };
    }
    if (fixedAttack?.dc !== undefined && !fixedAttack.useSpellcastingModifier) {
      return {
        mode: "dc" as const,
        value: fixedAttack.dc,
        ability: spell.save,
      };
    }
    return undefined;
  }, [fixedAttack, spell.save]);

  const slideoverSpellSource = useMemo(
    () => ({
      ...spellSource,
      fixedAttack: {
        ...fixedAttack,
        dc:
          fixedAttack?.dc ??
          getSpellSaveDc(character, equippedItems, spellCastingModifier),
      },
    }),
    [spellSource, fixedAttack, character, equippedItems, spellCastingModifier],
  );

  const openSlideover = useSpellSlideover(
    character,
    equippedItems,
    slideoverSpellSource,
    lang,
    text.spellCard,
    spellLevel,
  );

  const spellDamageBonus = resolveSpellDamageBonus(
    spellSource,
    spellCastingModifier,
    scaledDamageBonus,
  );

  const effectiveDamage = useMemo(() => {
    if (!spell.damage) {
      return undefined;
    }
    return {
      label: formatDamage(scaledDamage, spellDamageBonus),
      damageType: scaledDamage?.type,
    } as DamageEntry;
  }, [spell.damage, scaledDamage, spellDamageBonus]);

  const castingTime = text.spellCard.description.values.castingTime(
    equipmentSpellConfig?.castingTime ?? spell.castingTime,
  );

  const { remainingCharges, maxCharges } = getDisplayedCharges(
    spellSource,
    spellAvailability,
  );

  return (
    <div
      className="flex cursor-pointer items-center py-2 text-center leading-none"
      onClick={openSlideover}
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
      role="button"
    >
      <div className="w-8.75 relative">
        <SpellCastControl
          spellSource={spellSource}
          spellLevel={spellLevel}
          spellAvailability={spellAvailability}
          spellcasting={spellcasting}
          pactMagic={pactMagic}
          onCast={castSpell}
          onCastFromPool={onCastFromPool}
          text={text}
        />
      </div>
      <SpellIdentity spellSource={spellSource} text={text} lang={lang} />
      <div className="w-8.75">
        {castingTime ? (
          <Tippy content={castingTime}>
            {castingTime.match(/\b(\d+|\w)/g)?.join("") ?? ""}
          </Tippy>
        ) : (
          <EmptyRangeValue />
        )}
      </div>
      <div className="w-13.75">
        {spell.range > 0 ? (
          <DistanceValue value={spell.range} unit={text.feet} />
        ) : (
          <span className="text-[#12181c]">
            {text.spellCard.description.values.range(spell.range)}
          </span>
        )}
      </div>
      <div className="w-11.25">
        <BonusDisplay bonus={bonus} text={text.abilityNames} />
      </div>
      <div className="w-21.25">
        <div className="flex flex-col justify-center">
          {effectiveDamage ? (
            <DamageButton
              damage={effectiveDamage}
              text={text.damageTypes}
              iconClassName="size-3.5"
            />
          ) : (
            <EmptyRangeValue />
          )}
        </div>
      </div>
      {!isSmallSize && (
        <div className="flex-1 font-roboto-condensed text-xs text-[#75838b]">
          <SpellNotes
            spell={spell}
            spellLevel={spellLevel}
            characterLevel={characterLevel}
            remainingCharges={remainingCharges}
            maxCharges={maxCharges}
            text={{
              count: text.count,
              targets: text.targets,
              extendedDuration: text.extendedDuration,
              charges: text.charges,
              spells: text.spellCard,
            }}
            lang={lang}
          />
        </div>
      )}
    </div>
  );
}
