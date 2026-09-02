import { useMemo } from "react";
import Spell from "~dtos/types/spell.type";
import {
  getExtendsDuration,
  getScaledDamage,
  getScaledNumeric,
} from "../../../utils/spellsUtils";

function scaleIfDefined<T, S>(
  base: T | undefined,
  scale: (base: T) => S,
): S | undefined {
  return base === undefined ? undefined : scale(base);
}

export function useSpellScaling(
  spell: Spell,
  characterLevel: number,
  spellLevel: number,
) {
  return useMemo(() => {
    const scaleNumeric = (
      base: number,
      kind: "damageBonus" | "rays" | "targets" | "area",
    ) =>
      getScaledNumeric(base, spell.scaling, characterLevel, spellLevel, kind);

    return {
      damage: scaleIfDefined(spell.damage, (base) =>
        getScaledDamage(
          base,
          spell.scaling,
          characterLevel,
          spellLevel,
          "damage",
        ),
      ),
      extraDamage: scaleIfDefined(spell.extraDamage, (base) =>
        getScaledDamage(
          base,
          spell.scaling,
          characterLevel,
          spellLevel,
          "extraDamage",
        ),
      ),
      damageBonus: scaleIfDefined(spell.damageBonus, (base) =>
        scaleNumeric(base, "damageBonus"),
      ),
      rays: scaleIfDefined(spell.baseCount, (base) =>
        scaleNumeric(base, "rays"),
      ),
      targets: scaleIfDefined(spell.baseCount, (base) =>
        scaleNumeric(base, "targets"),
      ),
      area: scaleIfDefined(spell.area, (base) => ({
        ...base,
        distance: scaleNumeric(base.distance, "area"),
      })),
      duration: getExtendsDuration(spell.scaling, characterLevel, spellLevel),
    };
  }, [spell, characterLevel, spellLevel]);
}
