import MeleeWeapon from "@/assets/icons/MeleeWeapon.svg?react";
import RangedWeapon from "@/assets/icons/RangedWeapon.svg?react";
import UnarmedStrike from "@/assets/icons/UnarmedStrike.svg?react";
import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";

import { DamageType } from "~dtos/enums/damage-type";
import { getTotalProficiencyBonus } from "~dtos/utils/equipmentUtils";
import useCharacterAbilityScore from "../../../hooks/useCharacterAbilityScore";
import {
  formatDamage,
  getGrantAbility,
  getGrantDamage,
  resolveAttackValue,
} from "../../../utils/attackFormatUtils";
import { DistanceValue, EmptyRangeValue } from "../../summary/DistanceValue";
import { useFeatureAndTraitsSlideover } from "../../summary/slideovers/featuresAndTraits/useFeatureAndTraitsSlideover";
import AttackRow from "./AttackRow";
import { SupportedResolvedAction } from "./AttackTable";

const UNARMED_ACTION_NAMES = new Set(["Unarmed Strike", "Grapple Damage"]);

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly resolvedAction: SupportedResolvedAction;
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function ActionAttack({
  character,
  equippedItems,
  resolvedAction,
  text,
  lang,
}: Props) {
  const { grant: action, limitedUse } = resolvedAction;
  const openSlideover = useFeatureAndTraitsSlideover({
    character,
    equippedItems,
    lang,
    text,
    action: resolvedAction,
  });
  const { nameEn, nameFr } = action;

  const relevantAbility = useMemo(
    () => getGrantAbility(action, character, equippedItems),
    [action, character, equippedItems],
  );

  const { modifier: rawAbilityModifier } = useCharacterAbilityScore(
    character,
    relevantAbility ?? Ability.STRENGTH,
  );
  const abilityModifier = relevantAbility ? rawAbilityModifier : 0;

  const resolvedDamage = useMemo(
    () => getGrantDamage(action, character, equippedItems),
    [action, character, equippedItems],
  );

  const damageBonus = action.kind === "attack" ? abilityModifier : undefined;

  const numberOfUses = useMemo(() => {
    if (!limitedUse) {
      return undefined;
    }
    return typeof limitedUse.amount === "function"
      ? limitedUse.amount(character, equippedItems)
      : limitedUse.amount;
  }, [limitedUse, character, equippedItems]);

  const rechargeAbbreviation = useMemo(() => {
    if (!limitedUse) {
      return undefined;
    }
    return text.slotRecharge[limitedUse.recharge]
      .split(" ")
      .map((s) => s.charAt(0).toUpperCase())
      .join("");
  }, [limitedUse, text.slotRecharge]);

  const bonus = useMemo(() => {
    const proficiencyBonus = getTotalProficiencyBonus(character, equippedItems);
    if (action.kind === "attack") {
      return {
        mode: "attack" as const,
        value: abilityModifier + proficiencyBonus,
      };
    }
    if (action.kind === "save-effect") {
      return {
        mode: "dc" as const,
        value: 8 + proficiencyBonus + abilityModifier,
        ability: resolveAttackValue(
          action.saveEffect.saveAbility,
          character,
          equippedItems,
        ),
      };
    }
    return undefined;
  }, [action, abilityModifier, character, equippedItems]);

  const rangeDisplay = useMemo(() => {
    if (action.kind === "attack") {
      const distance = action.attack.reach ?? action.attack.range?.normal;
      return distance ? (
        <DistanceValue value={distance} unit={text.feet} />
      ) : (
        <EmptyRangeValue />
      );
    }
    if (action.kind === "save-effect") {
      return (
        <DistanceValue value={action.saveEffect.areaSize} unit={text.feet} />
      );
    }
    return action.range ? (
      <DistanceValue value={action.range} unit={text.feet} />
    ) : (
      <EmptyRangeValue />
    );
  }, [action, text.feet]);

  const rangeCaption =
    action.kind === "attack" && action.attack.reach ? text.reach : undefined;

  const icon = useMemo(() => {
    if (UNARMED_ACTION_NAMES.has(nameEn)) {
      return <UnarmedStrike className="inline-block size-4 align-top" />;
    }

    if (action.kind === "attack") {
      return action.attack.range ? (
        <RangedWeapon className="inline-block size-4 align-top" />
      ) : (
        <MeleeWeapon className="inline-block size-4 align-top" />
      );
    }
    if (
      action.kind === "attack-modifier" &&
      action.appliesToAttackKind === "ranged"
    ) {
      return <RangedWeapon className="inline-block size-4 align-top" />;
    }
    return <MeleeWeapon className="inline-block size-4 align-top" />;
  }, [nameEn, action]);

  return (
    <AttackRow
      icon={icon}
      name={
        <span className="text-[#242528]">
          {lang === "en" ? nameEn : nameFr}
        </span>
      }
      range={rangeDisplay}
      rangeCaption={rangeCaption}
      bonus={bonus}
      damage={{
        primary: {
          label: formatDamage(resolvedDamage, damageBonus) ?? "--",
          damageType:
            typeof resolvedDamage === "object"
              ? resolvedDamage.type
              : DamageType.NONE,
        },
      }}
      notes={
        limitedUse ? (
          <Tippy
            content={`${numberOfUses}/${
              text.slotRecharge[limitedUse.recharge]
            }`}
          >{`${numberOfUses}/${rechargeAbbreviation}`}</Tippy>
        ) : null
      }
      text={text}
      onClick={openSlideover}
    />
  );
}
