export const MY_ACCOUNT_KEY = ["accounts", "me"];
export const MY_CHARACTERS_KEY = ["characters"];
export const CHARACTER_KEY = (characterId: string) => [
  "characters",
  characterId,
];

export const INVENTORY_KEY = (inventoryId: string) => [
  "inventories",
  inventoryId,
];

export const CHARACTER_SHEET_KEY = (characterSheetId: string) => [
  "character-sheets",
  characterSheetId,
];

export const SPELL_DESCRIPTIONS_KEY = (lang: string) => [
  "spell-descriptions",
  lang,
];
