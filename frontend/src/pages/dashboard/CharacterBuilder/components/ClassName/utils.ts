import { xpTable } from "~dtos/constants/xp-table";

export function getCurrentLevel(currentXp: number) {
  let level = 20;

  for (let i = 0; i < xpTable.length; i += 1) {
    const requiredXP = xpTable[i];
    if (requiredXP && currentXp >= requiredXP) {
      level = i + 1;
    }
  }
  return level;
}

export function getLevelProgression(currentXp: number) {
  const level = getCurrentLevel(currentXp);

  const previousLevelXp = xpTable[level - 1];
  const currentLevelXp = xpTable[level];

  const progression =
    previousLevelXp && currentLevelXp
      ? ((previousLevelXp - currentXp) / (previousLevelXp - currentLevelXp)) *
        100
      : 0;

  const currentLevel = level === 20 ? 19 : level;

  return {
    currentLevel,
    nextLevel: level + 1,
    progression,
    previousLevelXp: previousLevelXp ?? 0,
    nextLevelXp: xpTable[currentLevel] ?? 0,
  };
}
