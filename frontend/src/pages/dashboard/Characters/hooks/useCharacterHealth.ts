import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import {
  ClassHitDieInfo,
  getFixedHp,
  getMaxHitPoints,
  getTotalAverageHp,
  getTotalHitPoints,
  getTotalPossibleHp,
  getTotalPossibleRolledHp,
} from "../utils/healthUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterEquippedItems from "./useCharacterEquippedItems";

export default function useCharacterHealth(character: Character) {
  const characterClasses = useCharacterClasses(character);
  const { equippedItems } = useCharacterEquippedItems(character);

  const classesHitDice: ClassHitDieInfo[] = useMemo(
    () =>
      characterClasses.map(({ classLevel, characterClass }) => ({
        level: classLevel.level,
        hitDie: characterClass?.hitDie ?? 0,
      })),
    [characterClasses],
  );

  return useMemo(() => {
    const totalHitPoints = getTotalHitPoints(
      character,
      equippedItems,
      classesHitDice,
    );

    const fixedHp = getFixedHp(character, equippedItems, classesHitDice);

    const maxHitPoints = getMaxHitPoints(
      character,
      equippedItems,
      classesHitDice,
    );
    const totalAverageHp = getTotalAverageHp(
      character,
      equippedItems,
      classesHitDice,
    );

    const totalPossibleHp = getTotalPossibleHp(
      character,
      equippedItems,
      classesHitDice,
    );
    const totalPossibleRolledHp = getTotalPossibleRolledHp(classesHitDice);

    return {
      totalHitPoints,
      fixedHp,
      maxHitPoints,
      totalAverageHp,
      totalPossibleHp,
      totalPossibleRolledHp,
    };
  }, [character, equippedItems, classesHitDice]);
}
