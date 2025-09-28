import { Money } from "~dtos/dto/money";
import { ToolCategory } from "../../enums/equipment/tools/tool-category";
import { MoneyType } from "../../enums/money-type";
import { ToolName } from "../../enums/equipment/tools/tool-name";

export interface Tool {
  name: ToolName;
  category: ToolCategory;
  cost: Money;
  weight: number;
}

export const ALCHEMIST_SUPPLIES: Tool = {
  name: ToolName.ALCHEMIST_SUPPLIES,
  category: ToolCategory.ARTISAN,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 8,
};

export const BREWER_SUPPLIES: Tool = {
  name: ToolName.BREWER_SUPPLIES,
  category: ToolCategory.ARTISAN,
  cost: { value: 20, currency: MoneyType.GOLD },
  weight: 9,
};

export const CALLIGRAPHER_SUPPLIES: Tool = {
  name: ToolName.CALLIGRAPHER_SUPPLIES,
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 5,
};

export const CARPENTER_TOOLS: Tool = {
  name: ToolName.CARPENTER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 15, currency: MoneyType.GOLD },
  weight: 6,
};

export const CARTOGRAPHER_TOOLS: Tool = {
  name: ToolName.CARTOGRAPHER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 8, currency: MoneyType.GOLD },
  weight: 6,
};

export const COBBLER_TOOLS: Tool = {
  name: ToolName.COBBLER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 5,
};

export const COOKING_UTENSILS: Tool = {
  name: ToolName.COOKING_UTENSILS,
  category: ToolCategory.ARTISAN,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 8,
};

export const GLASSBLOWER_TOOLS: Tool = {
  name: ToolName.GLASSBLOWER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 5,
};

export const JEWELER_TOOLS: Tool = {
  name: ToolName.JEWELER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 2,
};

export const LEATHERWORKER_TOOLS: Tool = {
  name: ToolName.LEATHERWORKER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 5,
};

export const MASON_TOOLS: Tool = {
  name: ToolName.MASON_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 8,
};

export const PAINTER_SUPPLIES: Tool = {
  name: ToolName.PAINTER_SUPPLIES,
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 5,
};

export const POTTER_TOOLS: Tool = {
  name: ToolName.POTTER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 3,
};

export const SMITH_TOOLS: Tool = {
  name: ToolName.SMITH_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 20, currency: MoneyType.GOLD },
  weight: 8,
};

export const TINKER_TOOLS: Tool = {
  name: ToolName.TINKER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 10,
};

export const WEAVER_TOOLS: Tool = {
  name: ToolName.WEAVER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 5,
};

export const WOODCARVER_TOOLS: Tool = {
  name: ToolName.WOODCARVER_TOOLS,
  category: ToolCategory.ARTISAN,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 5,
};

// Gaming Sets
export const DICE_SET: Tool = {
  name: ToolName.DICE_SET,
  category: ToolCategory.GAMING,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0,
};

export const DRAGONCHESS_SET: Tool = {
  name: ToolName.DRAGONCHESS_SET,
  category: ToolCategory.GAMING,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0.5,
};

export const PLAYING_CARD_SET: Tool = {
  name: ToolName.PLAYING_CARD_SET,
  category: ToolCategory.GAMING,
  cost: { value: 5, currency: MoneyType.SILVER },
  weight: 0,
};

export const THREE_DRAGON_ANTE_SET: Tool = {
  name: ToolName.THREE_DRAGON_ANTE_SET,
  category: ToolCategory.GAMING,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0,
};

// Musical Instruments
export const BAGPIPES: Tool = {
  name: ToolName.BAGPIPES,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 6,
};

export const DRUM: Tool = {
  name: ToolName.DRUM,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 6, currency: MoneyType.GOLD },
  weight: 3,
};

export const DULCIMER: Tool = {
  name: ToolName.DULCIMER,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 10,
};

export const FLUTE: Tool = {
  name: ToolName.FLUTE,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 2, currency: MoneyType.GOLD },
  weight: 1,
};

export const LUTE: Tool = {
  name: ToolName.LUTE,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 35, currency: MoneyType.GOLD },
  weight: 2,
};

export const LYRE: Tool = {
  name: ToolName.LYRE,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 2,
};

export const HORN: Tool = {
  name: ToolName.HORN,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 3, currency: MoneyType.GOLD },
  weight: 2,
};

export const PAN_FLUTE: Tool = {
  name: ToolName.PAN_FLUTE,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 12, currency: MoneyType.GOLD },
  weight: 2,
};

export const SHAWM: Tool = {
  name: ToolName.SHAWM,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 2, currency: MoneyType.GOLD },
  weight: 1,
};

export const VIOL: Tool = {
  name: ToolName.VIOL,
  category: ToolCategory.INSTRUMENTS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 1,
};

// Other tools
export const THIEVES_TOOLS: Tool = {
  name: ToolName.THIEVES_TOOLS,
  category: ToolCategory.OTHER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 1,
};

export const DISGUISE_KIT: Tool = {
  name: ToolName.DISGUISE_KIT,
  category: ToolCategory.OTHER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 3,
};

export const FORGERY_KIT: Tool = {
  name: ToolName.FORGERY_KIT,
  category: ToolCategory.OTHER,
  cost: { value: 15, currency: MoneyType.GOLD },
  weight: 5,
};

export const HERBALISM_KIT: Tool = {
  name: ToolName.HERBALISM_KIT,
  category: ToolCategory.OTHER,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 3,
};

export const NAVIGATOR_TOOLS: Tool = {
  name: ToolName.NAVIGATOR_TOOLS,
  category: ToolCategory.OTHER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 2,
};

export const POISONER_KIT: Tool = {
  name: ToolName.POISONER_KIT,
  category: ToolCategory.OTHER,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 2,
};

export const VEHICULES_LAND: Tool = {
  name: ToolName.VEHICULES_LAND,
  category: ToolCategory.OTHER,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const VEHICULES_WATER: Tool = {
  name: ToolName.VEHICULES_WATER,
  category: ToolCategory.OTHER,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const ALL_TOOLS: Tool[] = [
  ALCHEMIST_SUPPLIES,
  BREWER_SUPPLIES,
  CALLIGRAPHER_SUPPLIES,
  CARPENTER_TOOLS,
  CARTOGRAPHER_TOOLS,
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
