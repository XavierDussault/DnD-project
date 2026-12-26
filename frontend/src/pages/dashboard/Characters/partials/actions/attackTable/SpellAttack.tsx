import MeleeSpell from "@/assets/icons/MeleeSpell.svg?react";
import RangedSpell from "@/assets/icons/RangedSpell.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import RitualIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/RitualIcon";
import { useMemo } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassName } from "~dtos/enums/class-name";
import Spell, { SpellDuration } from "~dtos/types/spell.type";
import { formatDamage } from "../../../utils/attackFormatUtils";
import { FeatureSpellConfig } from "../../../utils/featureSpellUtils";
import {
  getDisplayedCharges,
  getSpellAttackBonus,
  getSpellSaveDc,
  resolveSpellDamageBonus,
} from "../../../utils/spellsUtils";
import { useSpellEquipmentAvailability } from "../../spells/hooks/useSpellAvailability";
import { useSpellCastingModifier } from "../../spells/hooks/useSpellCastingModifier";
import { useSpellScaling } from "../../spells/hooks/useSpellScaling";
import { DistanceValue } from "../../summary/DistanceValue";
import SpellNotes from "../../summary/SpellNotes";
import SpellSourceLabel from "../../summary/SpellSourceLabel";
import { useSpellSlideover } from "../../summary/slideovers/spells/useSpellSlideover";
import AttackRow from "./AttackRow";

export interface SpellAttackSource {
  spell: Spell;
  className?: ClassName;
  fixedAttack?: {
    toHitBonus?: number;
    dc?: number;
    useSpellcastingModifier?: boolean;
  };
  sourceEquipment?: Equipment;
  equipmentSpellConfig?: {
    itemId: string;
    cost: number;
    maxLevel?: number;
    targetLevel?: number;
    castingTime?: SpellDuration;
  };
  featureSpellConfig?: FeatureSpellConfig;
  damageModifier?: number;
}

interface Props {
  readonly character: Character;
  readonly spellAttack: SpellAttackSource;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function SpellAttack({
  character,
  spellAttack,
  equippedItems,
  text,
  lang,
}: Props) {
  const {
    spell,
    className,
    fixedAttack,
    sourceEquipment,
    equipmentSpellConfig,
    featureSpellConfig,
  } = spellAttack;

  const spellAvailability = useSpellEquipmentAvailability(
    spellAttack,
    character,
    equippedItems,
  );

  const spellCastingModifier = useSpellCastingModifier(
    character,
    equippedItems,
    className,
    fixedAttack,
    spell.edition,
  );

  const slideoverSpellSource = useMemo(
    () => ({
      ...spellAttack,
      fixedAttack: {
        ...fixedAttack,
        dc:
          fixedAttack?.dc ??
          getSpellSaveDc(character, equippedItems, spellCastingModifier),
      },
    }),
    [spellAttack, fixedAttack, character, equippedItems, spellCastingModifier],
  );

  const openSlideover = useSpellSlideover(
    character,
    equippedItems,
    slideoverSpellSource,
    lang,
    text.spells,
  );

  const bonus = useMemo(() => {
    if (
      fixedAttack?.toHitBonus !== undefined &&
      !fixedAttack.useSpellcastingModifier
    ) {
      return { mode: "attack" as const, value: fixedAttack.toHitBonus };
    }
    return {
      mode: "attack" as const,
      value: getSpellAttackBonus(
        character,
        equippedItems,
        spellCastingModifier,
      ),
    };
  }, [fixedAttack, spellCastingModifier, character, equippedItems]);

  const spellLevel =
    (equipmentSpellConfig ?? featureSpellConfig)?.targetLevel ?? spell.level;

  const { damage: scaledDamage, damageBonus: scaledDamageBonus } =
    useSpellScaling(spell, character.maxLevel, spellLevel);

  const spellDamageBonus = resolveSpellDamageBonus(
    spellAttack,
    spellCastingModifier,
    scaledDamageBonus,
  );

  const damage = scaledDamage
    ? {
        primary: {
          label: formatDamage(scaledDamage, spellDamageBonus) ?? "--",
          damageType: scaledDamage.type,
        },
      }
    : undefined;

  const { remainingCharges, maxCharges } = getDisplayedCharges(
    spellAttack,
    spellAvailability,
  );

  return (
    <AttackRow
      icon={
        spell.range > 0 ? (
          <RangedSpell className="inline-block size-4 align-top" />
        ) : (
          <MeleeSpell className="inline-block size-4 align-top" />
        )
      }
      name={
        <span className="text-[#242528]">
          {text.spells.header.names[spell.name]}
          {spell.ritual && (
            <RitualIcon className="ml-0.75 inline-block size-3 align-top" />
          )}
        </span>
      }
      subtitle={
        <span>
          <SpellSourceLabel
            className={className}
            sourceEquipment={sourceEquipment}
            classNames={text.classNames}
            equipmentNames={text.equipmentNames}
            lang={lang}
          />
          {" • "}
          {text.spells.description.level(spell.level)}
        </span>
      }
      range={
        spell.range > 0 ? (
          <DistanceValue value={spell.range} unit={text.feet} />
        ) : (
          <span className="text-[#12181c]">
            {text.spells.description.values.range(spell.range)}
          </span>
        )
      }
      bonus={bonus}
      damage={damage}
      notes={
        <SpellNotes
          spell={spell}
          spellLevel={spellLevel}
          characterLevel={character.maxLevel}
          remainingCharges={remainingCharges}
          maxCharges={maxCharges}
          text={text}
          lang={lang}
        />
      }
      text={text}
      onClick={openSlideover}
    />
  );
}
