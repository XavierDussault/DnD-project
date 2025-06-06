import { Money } from "~dtos/dto/money";
import { ToolCategory } from "./tool-category";
import { MoneyType } from "../money-type";

export interface Tool {
  name: string;
  category: ToolCategory;
  cost: Money;
  weight: number;
}

export const ALCHEMIST_SUPPLIES: Tool = {
  name: "Alchemist's Supplies",
  category: ToolCategory.ARTISAN,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 8,
};

export const BREWER_SUPPLIES: Tool = {
  name: "Brewer's Supplies",
  category: ToolCategory.ARTISAN,
  cost: { value: 20, currency: MoneyType.GOLD },
  weight: 9,
};

export const CALLIGRAPHER_SUPPLIES: Tool = {
  name: "Calligrapher's Supplies",
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 5,
};

export const CARPENTER_TOOLS: Tool = {
  name: "Carpenter's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 15, currency: MoneyType.GOLD },
  weight: 6,
};

export const CARTOGRAPHER_TOOLS: Tool = {
  name: "Cartographer's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 8, currency: MoneyType.GOLD },
  weight: 6,
};

export const COBBLER_TOOLS: Tool = {
  name: "Cobbler's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 5,
};

export const COOKING_UTENSILS: Tool = {
  name: "Cook's Utensils",
  category: ToolCategory.ARTISAN,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 8,
};

export const GLASSBLOWER_TOOLS: Tool = {
  name: "Glassblower's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 5,
};

export const JEWELER_TOOLS: Tool = {
  name: "Jeweler's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 2,
};

export const LEATHERWORKER_TOOLS: Tool = {
  name: "Leatherworker's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 5,
};

export const MASON_TOOLS: Tool = {
  name: "Mason's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 8,
};

export const PAINTER_SUPPLIES: Tool = {
  name: "Painter's Supplies",
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 5,
};

export const POTTER_TOOLS: Tool = {
  name: "Potter's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 3,
};

export const SMITH_TOOLS: Tool = {
  name: "Smith's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 20, currency: MoneyType.GOLD },
  weight: 8,
};

export const TINKER_TOOLS: Tool = {
  name: "Tinker's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 10,
};

export const WEAVER_TOOLS: Tool = {
  name: "Weaver's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 5,
};

export const WOODCARVER_TOOLS: Tool = {
  name: "Woodcarver's tools",
  category: ToolCategory.ARTISAN,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 5,
};

// Gaming Sets
export const DICE_SET: Tool = {
  name: "Dice set",
  category: ToolCategory.GAMING,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0,
};

export const DRAGONCHESS_SET: Tool = {
  name: "Dragonchess set",
  category: ToolCategory.GAMING,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0.5,
};

export const PLAYING_CARD_SET: Tool = {
  name: "Playing card set",
  category: ToolCategory.GAMING,
  cost: { value: 5, currency: MoneyType.SILVER },
  weight: 0,
};

export const THREE_DRAGON_ANTE_SET: Tool = {
  name: "Three-Dragon Ante set",
  category: ToolCategory.GAMING,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0,
};

// Musical Instruments
export const BAGPIPES: Tool = {
  name: "Bagpipes",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 6,
};

export const DRUM: Tool = {
  name: "Drum",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 6, currency: MoneyType.GOLD },
  weight: 3,
};

export const DULCIMER: Tool = {
  name: "Dulcimer",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 10,
};

export const FLUTE: Tool = {
  name: "Flute",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 2, currency: MoneyType.GOLD },
  weight: 1,
};

export const LUTE: Tool = {
  name: "Lute",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 35, currency: MoneyType.GOLD },
  weight: 2,
};

export const LYRE: Tool = {
  name: "Lyre",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 2,
};

export const HORN: Tool = {
  name: "Horn",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 3, currency: MoneyType.GOLD },
  weight: 2,
};

export const PAN_FLUTE: Tool = {
  name: "Pan flute",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 12, currency: MoneyType.GOLD },
  weight: 2,
};

export const SHAWM: Tool = {
  name: "Shawm",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 2, currency: MoneyType.GOLD },
  weight: 1,
};

export const VIOL: Tool = {
  name: "Viol",
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 1,
};

// Other tools
export const THIEVES_TOOLS: Tool = {
  name: "Thieves' tools",
  category: ToolCategory.OTHER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 1,
};

export const DISGUISE_KIT: Tool = {
  name: "Disguise kit",
  category: ToolCategory.OTHER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 3,
};

export const FORGERY_KIT: Tool = {
  name: "Forgery kit",
  category: ToolCategory.OTHER,
  cost: { value: 15, currency: MoneyType.GOLD },
  weight: 5,
};

export const HERBALISM_KIT: Tool = {
  name: "Herbalism kit",
  category: ToolCategory.OTHER,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 3,
};

export const NAVIGATOR_TOOLS: Tool = {
  name: "Navigator's tools",
  category: ToolCategory.OTHER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 2,
};

export const POISONER_KIT: Tool = {
  name: "Poisoner's kit",
  category: ToolCategory.OTHER,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 2,
};

export const VEHICULES_LAND: Tool = {
  name: "Vehicles (Land)",
  category: ToolCategory.OTHER,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const VEHICULES_WATER: Tool = {
  name: "Vehicles (Water)",
  category: ToolCategory.OTHER,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const ALL_TOOLS: Tool[] = [
  ALCHEMIST_SUPPLIES,
  BREWER_SUPPLIES,
  CALLIGRAPHER_SUPPLIES,
  CARPENTER_TOOLS,
  CARPENTER_TOOLS,
  COBBLER_TOOLS,
  COOKING_UTENSILS,
  GLASSBLOWER_TOOLS,
  JEWELER_TOOLS,
  LEATHERWORKER_TOOLS,
  MASON_TOOLS,
  PAINTER_SUPPLIES,
  POTTER_TOOLS,
  SMITH_TOOLS,
  TINKER_TOOLS,
  WEAVER_TOOLS,
  WOODCARVER_TOOLS,
  DICE_SET,
  DRAGONCHESS_SET,
  PLAYING_CARD_SET,
  THREE_DRAGON_ANTE_SET,
  BAGPIPES,
  DRUM,
  DULCIMER,
  FLUTE,
  LUTE,
  LYRE,
  HORN,
  PAN_FLUTE,
  SHAWM,
  VIOL,
  THIEVES_TOOLS,
  DISGUISE_KIT,
  FORGERY_KIT,
  HERBALISM_KIT,
  NAVIGATOR_TOOLS,
  POISONER_KIT,
  VEHICULES_LAND,
  VEHICULES_WATER,
];
