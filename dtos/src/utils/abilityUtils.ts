const sortDesc = (dice: number[]) => dice.sort((a, b) => b - a);

export const calculateTopThreeSum = (dice: number[]) =>
  sortDesc(dice)
    .slice(0, 3)
    .reduce((sum, n) => sum + n, 0);
