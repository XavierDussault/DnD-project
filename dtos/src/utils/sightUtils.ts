import { SightType } from "~dtos/enums/sight-type";
import { Sighted } from "~dtos/types/sighted.type";
import { Sights } from "~dtos/types/sights.type";

function getSightRange(sources: Sighted[], type: SightType) {
  const bestRange = Math.max(
    0,
    ...sources.map(({ sight }) => sight?.[type] ?? 0),
  );

  return sources.reduce(
    (range, { sightBonus }) => range + (sightBonus?.[type] ?? 0),
    bestRange,
  );
}

export function getTotalSights(sources: Sighted[]): Sights {
  return {
    [SightType.BLINDSIGHT]: getSightRange(sources, SightType.BLINDSIGHT),
    [SightType.DARKVISION]: getSightRange(sources, SightType.DARKVISION),
    [SightType.TREMORSENSE]: getSightRange(sources, SightType.TREMORSENSE),
    [SightType.TRUESIGHT]: getSightRange(sources, SightType.TRUESIGHT),
  };
}
