import { LanguageName } from "~dtos/enums/languages/language-name";
import { SourceCategory } from "~dtos/enums/source-category";

export interface Language {
  name: LanguageName;
  source: SourceCategory;
  exotic: boolean;
}

export const ABYSSAL: Language = {
  name: LanguageName.ABYSSAL,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const AQUAN: Language = {
  name: LanguageName.AQUAN,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const AURAN: Language = {
  name: LanguageName.AURAN,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const CELESTIAL: Language = {
  name: LanguageName.CELESTIAL,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const COMMON: Language = {
  name: LanguageName.COMMON,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const DEEP_SPEECH: Language = {
  name: LanguageName.DEEP_SPEECH,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const DRACONIC: Language = {
  name: LanguageName.DRACONIC,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const DRUIDIC: Language = {
  name: LanguageName.DRUIDIC,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const DWARVISH: Language = {
  name: LanguageName.DWARVISH,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const ELVISH: Language = {
  name: LanguageName.ELVISH,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const GIANT: Language = {
  name: LanguageName.GIANT,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const GNOMISH: Language = {
  name: LanguageName.GNOMISH,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const GOBLIN: Language = {
  name: LanguageName.GOBLIN,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const HALFLING: Language = {
  name: LanguageName.HALFLING,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const IGNAN: Language = {
  name: LanguageName.IGNAN,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const INFERNAL: Language = {
  name: LanguageName.INFERNAL,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const ORC: Language = {
  name: LanguageName.ORC,
  source: SourceCategory.CORE_RULES,
  exotic: false,
};

export const PRIMORDIAL: Language = {
  name: LanguageName.PRIMORDIAL,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const SYLVAN: Language = {
  name: LanguageName.SYLVAN,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const TERRAN: Language = {
  name: LanguageName.TERRAN,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const THIEVES_CANT: Language = {
  name: LanguageName.THIEVES_CANT,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const UNDERCOMMON: Language = {
  name: LanguageName.UNDERCOMMON,
  source: SourceCategory.CORE_RULES,
  exotic: true,
};

export const ABANASINIAN: Language = {
  name: LanguageName.ABANASINIAN,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const ERGOT: Language = {
  name: LanguageName.ERGOT,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const HADOZEE: Language = {
  name: LanguageName.HADOZEE,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const ISTARIAN: Language = {
  name: LanguageName.ISTARIAN,
  source: SourceCategory.EXPENDED_RULES,
  exotic: true,
};

export const KHAROLIAN: Language = {
  name: LanguageName.KHAROLIAN,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const KENDERSPEAK: Language = {
  name: LanguageName.KENDERSPEAK,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const KHUR: Language = {
  name: LanguageName.KHUR,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const KOTIAN: Language = {
  name: LanguageName.KOTIAN,
  source: SourceCategory.EXPENDED_RULES,
  exotic: true,
};

export const NERAKESE: Language = {
  name: LanguageName.NERAKESE,
  source: SourceCategory.EXPENDED_RULES,
  exotic: true,
};

export const NORDMAARIAN: Language = {
  name: LanguageName.NORDMAARIAN,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const OGRE: Language = {
  name: LanguageName.OGRE,
  source: SourceCategory.EXPENDED_RULES,
  exotic: true,
};

export const SOLAMNIC: Language = {
  name: LanguageName.SOLAMNIC,
  source: SourceCategory.EXPENDED_RULES,
  exotic: false,
};

export const BIRDFOLK: Language = {
  name: LanguageName.BIRDFOLK,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const CERVAN: Language = {
  name: LanguageName.CERVAN,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const FEATHER_SPEECH: Language = {
  name: LanguageName.FEATHER_SPEECH,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const HEDGE: Language = {
  name: LanguageName.HEDGE,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const JERBEEN: Language = {
  name: LanguageName.JERBEEN,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const MAPACH: Language = {
  name: LanguageName.MAPACH,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const VULPIN: Language = {
  name: LanguageName.VULPIN,
  source: SourceCategory.HUMBLEWOOD,
  exotic: false,
};

export const DARAKHUL: Language = {
  name: LanguageName.DARAKHUL,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const ERINA: Language = {
  name: LanguageName.ERINA,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const HUGINNS_SPEECH: Language = {
  name: LanguageName.HUGINNS_SPEECH,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const NORTHERN_TONGUE: Language = {
  name: LanguageName.NORTHERN_TONGUE,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const RAVENFOLK: Language = {
  name: LanguageName.RAVENFOLK,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const UMBRAL: Language = {
  name: LanguageName.UMBRAL,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const VOID_SPEECH: Language = {
  name: LanguageName.VOID_SPEECH,
  source: SourceCategory.KOBOLD_PRESS,
  exotic: false,
};

export const DEALKYR: Language = {
  name: LanguageName.DEALKYR,
  source: SourceCategory.OTHER,
  exotic: true,
};

export const GITH: Language = {
  name: LanguageName.GITH,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const KRAUL: Language = {
  name: LanguageName.KRAUL,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const LEONIN: Language = {
  name: LanguageName.LEONIN,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const LOXODON: Language = {
  name: LanguageName.LOXODON,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const MARQUESIAN: Language = {
  name: LanguageName.MARQUESIAN,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const MERFOLK: Language = {
  name: LanguageName.MERFOLK,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const MINOTAUR: Language = {
  name: LanguageName.MINOTAUR,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const NAUSH: Language = {
  name: LanguageName.NAUSH,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const QUORI: Language = {
  name: LanguageName.QUORI,
  source: SourceCategory.OTHER,
  exotic: true,
};

export const RIEDRAN: Language = {
  name: LanguageName.RIEDRAN,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const SPHINX: Language = {
  name: LanguageName.SPHINX,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const TRI_KEEN: Language = {
  name: LanguageName.TRI_KEEN,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const VEDALKEN: Language = {
  name: LanguageName.VEDALKEN,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const YETI: Language = {
  name: LanguageName.YETI,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const ZEMNIAN: Language = {
  name: LanguageName.ZEMNIAN,
  source: SourceCategory.OTHER,
  exotic: false,
};

export const ALL_LANGUAGES: Language[] = [
  ABYSSAL,
  CELESTIAL,
  COMMON,
  DEEP_SPEECH,
  DRACONIC,
  DRUIDIC,
  DWARVISH,
  ELVISH,
  GIANT,
  GNOMISH,
  GOBLIN,
  HALFLING,
  INFERNAL,
  ORC,
  PRIMORDIAL,
  SYLVAN,
  THIEVES_CANT,
  UNDERCOMMON,
  ABANASINIAN,
  ERGOT,
  HADOZEE,
  ISTARIAN,
  KHAROLIAN,
  KENDERSPEAK,
  KHUR,
  KOTIAN,
  NERAKESE,
  NORDMAARIAN,
  OGRE,
  SOLAMNIC,
  BIRDFOLK,
  CERVAN,
  FEATHER_SPEECH,
  HEDGE,
  JERBEEN,
  MAPACH,
  VULPIN,
  DARAKHUL,
  ERINA,
  HUGINNS_SPEECH,
  NORTHERN_TONGUE,
  RAVENFOLK,
  UMBRAL,
  VOID_SPEECH,
  DEALKYR,
  GITH,
  KRAUL,
  LEONIN,
  LOXODON,
  MARQUESIAN,
  MERFOLK,
  MINOTAUR,
  NAUSH,
  QUORI,
  RIEDRAN,
  SPHINX,
  TRI_KEEN,
  VEDALKEN,
  YETI,
  ZEMNIAN,
];

export const CHOOSABLE_LANGUAGES: Language[] = [
  ABYSSAL,
  CELESTIAL,
  COMMON,
  DEEP_SPEECH,
  DRACONIC,
  DWARVISH,
  ELVISH,
  GIANT,
  GNOMISH,
  GOBLIN,
  HALFLING,
  INFERNAL,
  ORC,
  PRIMORDIAL,
  SYLVAN,
  UNDERCOMMON,
  ABANASINIAN,
  ERGOT,
  HADOZEE,
  ISTARIAN,
  KHAROLIAN,
  KENDERSPEAK,
  KHUR,
  KOTIAN,
  NERAKESE,
  NORDMAARIAN,
  OGRE,
  SOLAMNIC,
  BIRDFOLK,
  CERVAN,
  FEATHER_SPEECH,
  HEDGE,
  JERBEEN,
  MAPACH,
  VULPIN,
  DARAKHUL,
  ERINA,
  HUGINNS_SPEECH,
  NORTHERN_TONGUE,
  RAVENFOLK,
  UMBRAL,
  VOID_SPEECH,
  DEALKYR,
  GITH,
  KRAUL,
  LEONIN,
  LOXODON,
  MARQUESIAN,
  MERFOLK,
  MINOTAUR,
  NAUSH,
  QUORI,
  RIEDRAN,
  SPHINX,
  TRI_KEEN,
  VEDALKEN,
  YETI,
  ZEMNIAN,
];
