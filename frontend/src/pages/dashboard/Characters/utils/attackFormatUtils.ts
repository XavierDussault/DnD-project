import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import {
  ActionGrant,
  LevelOrCharacterResolvable,
} from "~dtos/types/action-grant";
import { displayModifier } from "~dtos/utils/commonUtils";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import { findReferenceSpell } from "~dtos/utils/spellsUtils";
import { SpellAttackSource } from "../partials/actions/attackTable/SpellAttack";

export function formatDamage(
  damage: Damage | number | undefined,
  bonus?: number,
): string | null {
  if (damage === undefined) {
    return null;
  }
  if (typeof damage === "number") {
    return `${damage + (bonus ?? 0)}`;
  }
  const displayBonus =
    bonus !== undefined && bonus !== 0
      ? `${displayModifier(bonus)}${Math.abs(bonus)}`
      : "";

  return `${
    typeof damage.value === "object"
      ? `${damage.value.amount}d${damage.value.dieValue}${displayBonus}`
      : `${damage.value + (bonus ?? 0)}`
  }`;
}

export function getVersatileDamage(damage: Weapon["weaponGroup"]["damage"]) {
  if (typeof damage.value !== "object") {
    return undefined;
  }
  return {
    ...damage,
    value: { ...damage.value, dieValue: damage.value.dieValue + 2 },
  };
}

export function getDamageType(damage: Damage | number | undefined) {
  return typeof damage === "object" ? damage.type : undefined;
}

export function resolveAttackValue<T>(
  value: LevelOrCharacterResolvable<T>,
  character: Character,
  equippedItems: Inventory["items"],
): T {
  if (typeof value !== "function") {
    return value;
  }

  const fn = value as (...args: unknown[]) => T;

  return fn.length <= 1 ? fn(character.maxLevel) : fn(character, equippedItems);
}

export function getEquipmentSpellSources(
  equippedItems: Inventory["items"],
): SpellAttackSource[] {
  return equippedItems.flatMap((item) => {
    const reference = getActiveEquipment(item);
    if (!reference?.spells) {
      return [];
    }

    return reference.spells
      .map((entry): SpellAttackSource | null => {
        const spell = findReferenceSpell(entry.name);
        if (!spell) {
          return null;
        }

        let targetLevel = entry.targetLevel;
        if (!targetLevel && !entry.maxLevel) {
          targetLevel = spell.level;
        }

        return {
          spell,
          fixedAttack: {
            toHitBonus: entry.toHitBonus,
            dc: entry.dc,
            useSpellcastingModifier: entry.useSpellcastingModifier,
          },
          sourceEquipment: reference,
          equipmentSpellConfig: {
            itemId: item.id,
            targetLevel,
            cost: entry.cost,
            maxLevel: entry.maxLevel,
            castingTime: entry.castingTime,
          },
        };
      })
      .filter((source): source is SpellAttackSource => source !== null);
  });
}

export function getGrantAbility(
  grant: ActionGrant,
  character: Character,
  equippedItems: Inventory["items"],
): Ability | undefined {
  switch (grant.kind) {
    case "attack":
      return resolveAttackValue(
        grant.attack.attackAbility,
        character,
        equippedItems,
      );
    case "save-effect":
      return resolveAttackValue(
        grant.saveEffect.saveAbility,
        character,
        equippedItems,
      );
    default:
      return undefined;
  }
}

export function getGrantDamage(
  grant: ActionGrant,
  character: Character,
  equippedItems: Inventory["items"],
) {
  switch (grant.kind) {
    case "damage":
      return grant.damage;
    case "attack-modifier":
      return resolveAttackValue(grant.bonusDamage, character, equippedItems);
    case "attack":
      return resolveAttackValue(
        grant.attack.damageDice,
        character,
        equippedItems,
      );
    case "save-effect":
      return resolveAttackValue(
        grant.saveEffect.damageDice,
        character,
        equippedItems,
      );
    default:
      return undefined;
  }
}
