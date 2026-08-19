import MeleeSpell from "@/assets/icons/MeleeSpell.svg?react";
import RangedSpell from "@/assets/icons/RangedSpell.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import RitualIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/RitualIcon";
import { resolveClassSpellCastingModifier } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/spellUtils";
import { getEquipmentName } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { useMemo } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassName } from "~dtos/enums/class-name";
import Spell from "~dtos/types/spell.type";
import { formatDamage } from "../../../utils/attackFormatUtils";
import SpellNotes from "../../SpellNotes";
import { useSpellSlideover } from "../../summary/slideovers/useSpellSlideover";
import AttackRow, { DistanceValue, EmptyRangeValue } from "./AttackRow";

export interface SpellAttackSource {
  spell: Spell;
  className?: ClassName;
  fixedAttack?: {
    toHitBonus?: number;
    dc?: number;
    useSpellcastingModifier?: boolean;
  };
  sourceEquipment?: Equipment;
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
  const { spell, className, fixedAttack, sourceEquipment } = spellAttack;

  const spellCastingModifier = useMemo(() => {
    if (fixedAttack && !className) {
      return Math.max(
        ...character.classes.map((c) =>
          resolveClassSpellCastingModifier(
            c.name,
            character.choices,
            character.abilityScores,
            equippedItems,
            spell.edition,
          ),
        ),
      );
    }
    if (className) {
      return resolveClassSpellCastingModifier(
        className,
        character.choices,
        character.abilityScores,
        equippedItems,
        spell.edition,
      );
    }
    return 0;
  }, [fixedAttack, className, character, equippedItems, spell.edition]);

  const openSlideover = useSpellSlideover(
    {
      ...spellAttack,
      fixedAttack: {
        ...fixedAttack,
        dc:
          fixedAttack?.dc ??
          8 + character.proficiencyBonus + spellCastingModifier,
      },
    },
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
      value: (spellCastingModifier ?? 0) + character.proficiencyBonus,
    };
  }, [fixedAttack, spellCastingModifier, character.proficiencyBonus]);

  const spellDamageBonus = useMemo(() => {
    if (spell.addModifier) {
      return spellCastingModifier;
    }
    return spell.damageBonus;
  }, [spell.addModifier, spell.damageBonus, spellCastingModifier]);

  const damage = spell.damage
    ? {
        primary: {
          label: formatDamage(spell.damage, spellDamageBonus) ?? "--",
          damageType:
            typeof spell.damage === "object" ? spell.damage.type : undefined,
        },
      }
    : undefined;

  let referenceSource;
  if (className) {
    referenceSource = text.classNames[className];
  } else if (sourceEquipment) {
    referenceSource = (
      <span className={getRarityClassName(sourceEquipment?.rarity)}>
        {getEquipmentName(sourceEquipment, lang, text.equipmentNames)}
      </span>
    );
  }

  const subtitle = (
    <>
      {referenceSource} • {text.spells.description.level(spell.level)}
    </>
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
      subtitle={<span>{subtitle}</span>}
      range={
        spell.range > 0 ? (
          <DistanceValue value={spell.range} unit={text.feet} />
        ) : (
          <EmptyRangeValue />
        )
      }
      bonus={bonus}
      damage={damage}
      notes={
        <SpellNotes
          spell={spell}
          characterLevel={character.maxLevel}
          spellLevel={spell.level}
          text={text}
          lang={lang}
        />
      }
      text={text}
      onClick={openSlideover}
    />
  );
}
