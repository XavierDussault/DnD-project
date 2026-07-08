import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SightType } from "~dtos/enums/sight-type";
import { Sighted } from "~dtos/types/sighted.type";
import { Sights } from "~dtos/types/sights.type";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import useCharacterClasses from "./useCharacterClasses";

// ─── Constantes & helpers ─────────────────────────────────────────────────────

export const ZERO_SIGHTS: Sights = {
  [SightType.BLINDSIGHT]: 0,
  [SightType.DARKVISION]: 0,
  [SightType.TREMORSENSE]: 0,
  [SightType.TRUESIGHT]: 0,
};

function mergeSights(base: Sights, grants: Partial<Sights>): Sights {
  const result = { ...base };
  (Object.entries(grants) as [SightType, number | undefined][]).forEach(
    ([type, range]) => {
      if (range != null) {
        result[type] = Math.max(result[type], range);
      }
    },
  );
  return result;
}

function hasSight(source: Sighted): source is Required<Sighted> {
  return source.sight != null;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export default function useCharacterSights(
  character: Character,
  equippedItems: Inventory["items"],
): Sights {
  const classes = useCharacterClasses(character);

  const referenceEquippedItems = useMemo(
    () =>
      equippedItems
        .map((item) => getReferenceEquipment(item))
        .filter((equipment) => equipment !== null),
    [equippedItems],
  );

  const classFeatures = useMemo(
    () => classes.flatMap((c) => c.unlockedFeatures),
    [classes],
  );

  return useMemo(() => {
    const sources: Sighted[] = [...referenceEquippedItems, ...classFeatures];

    return sources
      .filter(hasSight)
      .reduce((acc, source) => mergeSights(acc, source.sight), ZERO_SIGHTS);
  }, [referenceEquippedItems, classFeatures]);
}
