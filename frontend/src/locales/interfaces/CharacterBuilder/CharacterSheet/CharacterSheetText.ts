export default interface CharacterSheetText {
  proficiencyBonus: {
    topLine: string;
    bottomLine: string;
    slideover: {
    title: string;
      characterBonus: string;
      scalingTable: string;
      monsterBonus: string;
      usesLimit: string;
      bonusFactor: string;
      otherFactors: string;
      generalRules: string;
    };
  };
}
