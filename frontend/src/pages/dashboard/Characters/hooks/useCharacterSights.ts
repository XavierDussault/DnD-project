import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Sighted } from "~dtos/types/sighted.type";
import { Sights } from "~dtos/types/sights.type";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import { getTotalSights } from "~dtos/utils/sightUtils";
import useCharacterClasses from "./useCharacterClasses";

export default function useCharacterSights(
  character: Character,
  equippedItems: Inventory["items"],
): Sights {
  const classes = useCharacterClasses(character);

  const referenceEquippedItems = useMemo(
    () =>
      equippedItems
        .map((item) => getActiveEquipment(item))
        .filter((equipment) => equipment !== null),
    [equippedItems],
  );

  const classFeatures = useMemo(
    () => classes.flatMap((c) => c.unlockedFeatures),
    [classes],
  );

  return useMemo(() => {
    const sources: Sighted[] = [
      { sight: character.sight },
      ...referenceEquippedItems,
      ...classFeatures,
    ];

    return getTotalSights(sources);
  }, [character.sight, referenceEquippedItems, classFeatures]);
}
