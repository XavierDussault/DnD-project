import { Choices } from "~dtos/dto/character-dto";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { Source } from "~dtos/enums/source";
import { OptionGroup } from "~dtos/types/options.type";
import { Tool } from "~dtos/types/tool.type";
import { ToolCategory } from "../../enums/equipment/tools/tool-category";
import { ToolName } from "../../enums/equipment/tools/tool-name";
import { MoneyType } from "../../enums/money-type";

const descriptionEn = (category: ToolCategory, textEn?: string) => {
  switch (category) {
    case ToolCategory.ARTISAN:
      return "These special tools include the items needed to pursue a craft or trade. Proficiency with a set of artisan's tools lets you add your proficiency bonus to any ability checks you make using the tools in your craft. Each type of artisan's tools requires a separate proficiency.";
    case ToolCategory.GAMING:
      return "If you are proficient with a gaming set, you can add your proficiency bonus to ability checks you make to play a game with that set.";
    case ToolCategory.INSTRUMENTS:
      return "If you have proficiency with a given musical instrument, you can add your proficiency bonus to any ability checks you make to play music with the instrument. A bard can use a musical instrument as a spellcasting focus.";
    default:
      return textEn ?? "";
  }
};

const descriptionFr = (category: ToolCategory, textFr?: string) => {
  switch (category) {
    case ToolCategory.ARTISAN:
      return "Ces outils spécialisés comprennent les objets nécessaires à la pratique d'un métier artisanal. La maîtrise d'un ensemble d'outils d'artisan vous permet d'ajouter votre bonus de compétence à tous les jets de caractéristique que vous effectuez en utilisant ces outils. Chaque type d'outils d'artisan requiert une compétence distincte.";
    case ToolCategory.GAMING:
      return "Si vous maîtrisez un jeu de société, vous pouvez ajouter votre bonus de compétence aux jets de caractéristique que vous effectuez pour jouer avec ce jeu.";
    case ToolCategory.INSTRUMENTS:
      return "Si vous maîtrisez un instrument de musique, vous pouvez ajouter votre bonus de compétence à tous les jets de compétence effectués pour jouer de cet instrument. Un barde peut également utiliser un instrument de musique comme objet de concentration pour ses sorts.";
    default:
      return textFr ?? "";
  }
};

const base = (category: ToolCategory, textEn?: string, textFr?: string) => ({
  category,
  image:
    "https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/tool.jpg",
  canStack: true,
  equipmentType: EquipmentType.TOOL,
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  damageResistance: [],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(category, textEn)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr(category, textFr)] }],
  },
});

export const ALCHEMIST_SUPPLIES: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.ALCHEMIST_SUPPLIES,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 8,
};

export const BREWER_SUPPLIES: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.BREWER_SUPPLIES,
  cost: { value: 20, currency: MoneyType.GOLD },
  weight: 9,
};

export const CALLIGRAPHER_SUPPLIES: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.CALLIGRAPHER_SUPPLIES,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 5,
};

export const CARPENTER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.CARPENTER_TOOLS,
  cost: { value: 15, currency: MoneyType.GOLD },
  weight: 6,
};

export const CARTOGRAPHER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.CARTOGRAPHER_TOOLS,
  cost: { value: 8, currency: MoneyType.GOLD },
  weight: 6,
};

export const COBBLER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.COBBLER_TOOLS,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 5,
};

export const COOKING_UTENSILS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.COOKING_UTENSILS,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 8,
};

export const GLASSBLOWER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.GLASSBLOWER_TOOLS,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 5,
};

export const JEWELER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.JEWELER_TOOLS,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 2,
};

export const LEATHERWORKER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.LEATHERWORKER_TOOLS,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 5,
};

export const MASON_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.MASON_TOOLS,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 8,
};

export const PAINTER_SUPPLIES: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.PAINTER_SUPPLIES,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 5,
};

export const POTTER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.POTTER_TOOLS,
  cost: { value: 10, currency: MoneyType.GOLD },
  weight: 3,
};

export const SMITH_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.SMITH_TOOLS,
  cost: { value: 20, currency: MoneyType.GOLD },
  weight: 8,
};

export const TINKER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.TINKER_TOOLS,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 10,
};

export const WEAVER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.WEAVER_TOOLS,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 5,
};

export const WOODCARVER_TOOLS: Tool = {
  ...base(ToolCategory.ARTISAN),
  name: ToolName.WOODCARVER_TOOLS,
  cost: { value: 1, currency: MoneyType.GOLD },
  weight: 5,
};

// Gaming Sets
export const DICE_SET: Tool = {
  ...base(ToolCategory.GAMING),
  name: ToolName.DICE_SET,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0,
};

export const DRAGONCHESS_SET: Tool = {
  ...base(ToolCategory.GAMING),
  name: ToolName.DRAGONCHESS_SET,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0.5,
};

export const PLAYING_CARD_SET: Tool = {
  ...base(ToolCategory.GAMING),
  name: ToolName.PLAYING_CARD_SET,
  cost: { value: 5, currency: MoneyType.SILVER },
  weight: 0,
};

export const THREE_DRAGON_ANTE_SET: Tool = {
  ...base(ToolCategory.GAMING),
  name: ToolName.THREE_DRAGON_ANTE_SET,
  cost: { value: 1, currency: MoneyType.SILVER },
  weight: 0,
};

// Musical Instruments
export const BAGPIPES: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.BAGPIPES,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 6,
};

export const DRUM: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.DRUM,
  cost: { value: 6, currency: MoneyType.GOLD },
  weight: 3,
};

export const DULCIMER: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.DULCIMER,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 10,
};

export const FLUTE: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.FLUTE,
  cost: { value: 2, currency: MoneyType.GOLD },
  weight: 1,
};

export const LUTE: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.LUTE,
  cost: { value: 35, currency: MoneyType.GOLD },
  weight: 2,
};

export const LYRE: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.LYRE,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 2,
};

export const HORN: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.HORN,
  cost: { value: 3, currency: MoneyType.GOLD },
  weight: 2,
};

export const PAN_FLUTE: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.PAN_FLUTE,
  cost: { value: 12, currency: MoneyType.GOLD },
  weight: 2,
};

export const SHAWM: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.SHAWM,
  cost: { value: 2, currency: MoneyType.GOLD },
  weight: 1,
};

export const VIOL: Tool = {
  ...base(ToolCategory.INSTRUMENTS),
  name: ToolName.VIOL,
  cost: { value: 30, currency: MoneyType.GOLD },
  weight: 1,
};

// Other tools
export const THIEVES_TOOLS: Tool = {
  ...base(
    ToolCategory.OTHER,
    "This set of tools includes a small file, a set of lock picks, a small mirror mounted on a metal handle, a set of narrow-bladed scissors, and a pair of pliers. Proficiency with these tools lets you add your proficiency bonus to any ability checks you make to disarm traps or open locks.",
    "Cet ensemble d'outils comprend une petite lime, un jeu de crochets de serrure, un petit miroir monté sur un manche en métal, un jeu de ciseaux à lames étroites et une paire de pinces. La maîtrise de ces outils vous permet d'ajouter votre bonus de maîtrise à tous les tests de capacité que vous effectuez pour désamorcer des pièges ou ouvrir des serrures.",
  ),
  name: ToolName.THIEVES_TOOLS,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 1,
};

export const DISGUISE_KIT: Tool = {
  ...base(
    ToolCategory.OTHER,
    "This pouch of cosmetics, hair dye, and small props lets you create disguises that change your physical appearance. Proficiency with this kit lets you add your proficiency bonus to any ability checks you make to create a visual disguise.",
    "Ce coffret contenant des produits cosmétiques, des colorants capillaires et divers accessoires vous permet de créer des déguisements pour modifier votre apparence physique. Maîtriser cet outil vous permet d'ajouter votre bonus de compétence à tous les jets de compétence effectués pour créer un déguisement.",
  ),
  name: ToolName.DISGUISE_KIT,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 3,
};

export const FORGERY_KIT: Tool = {
  ...base(
    ToolCategory.OTHER,
    "This small box contains a variety of papers and parchments, pens and inks, seals and sealing wax, gold and silver leaf, and other supplies necessary to create convincing forgeries of physical documents. Proficiency with this kit lets you add your proficiency bonus to any ability checks you make to create a physical forgery of a document.",
    "Cette petite boîte contient divers types de papier et de parchemin, des stylos et de l'encre, des sceaux et de la cire à cacheter, des feuilles d'or et d'argent, ainsi que d'autres accessoires nécessaires à la fabrication de faux documents. La maîtrise de cet outil vous permet d'ajouter votre bonus de compétence à tous les jets de compétence effectués pour falsifier un document.",
  ),
  name: ToolName.FORGERY_KIT,
  cost: { value: 15, currency: MoneyType.GOLD },
  weight: 5,
};

export const HERBALISM_KIT: Tool = {
  ...base(
    ToolCategory.OTHER,
    "This kit contains a variety of instruments such as clippers, mortar and pestle, and pouches and vials used by herbalists to create remedies and potions. Proficiency with this kit lets you add your proficiency bonus to any ability checks you make to identify or apply herbs. Also, proficiency with this kit is required to create antitoxin and any potion of healing.",
    "Ce kit contient divers instruments tels que des ciseaux, un mortier et un pilon, ainsi que des sachets et des flacons, utilisés par les herboristes pour préparer des remèdes et des potions. La maîtrise de ce kit vous permet d'ajouter votre bonus de compétence à tous les jets de compétence effectués pour identifier ou utiliser des plantes médicinales. De plus, la maîtrise de ce kit est indispensable pour préparer un antidote et toute potion de guérison.",
  ),
  name: ToolName.HERBALISM_KIT,
  cost: { value: 5, currency: MoneyType.GOLD },
  weight: 3,
};

export const NAVIGATOR_TOOLS: Tool = {
  ...base(
    ToolCategory.OTHER,
    "This set of instruments is used for navigation at sea. Proficiency with navigator's tools lets you chart a ship's course and follow navigation charts. In addition, these tools allow you to add your proficiency bonus to any ability check you make to avoid getting lost at sea.",
    "Cet ensemble d'instruments est utilisé pour la navigation en mer. Maîtriser ces outils de navigation vous permet de tracer la route du navire et de consulter les cartes marines. De plus, ces outils vous permettent d'ajouter votre bonus de compétence à tout test de compétence effectué pour éviter de se perdre en mer.",
  ),
  name: ToolName.NAVIGATOR_TOOLS,
  cost: { value: 25, currency: MoneyType.GOLD },
  weight: 2,
};

export const POISONER_KIT: Tool = {
  ...base(
    ToolCategory.OTHER,
    "A poisoner's kit includes the vials, chemicals, and other equipment necessary for the creation of poisons. Proficiency with this kit lets you add your proficiency bonus to any ability checks you make to craft or use poisons.",
    "Un kit de préparation de poisons comprend les flacons, les produits chimiques et le matériel nécessaire à la fabrication de poisons. La maîtrise de ce kit vous permet d'ajouter votre bonus de compétence à tous les jets de compétence effectués pour fabriquer ou utiliser des poisons.",
  ),
  name: ToolName.POISONER_KIT,
  cost: { value: 50, currency: MoneyType.GOLD },
  weight: 2,
};

export const VEHICLES_LAND: Tool = {
  ...base(ToolCategory.OTHER),
  name: ToolName.VEHICLES_LAND,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const VEHICLES_WATER: Tool = {
  ...base(ToolCategory.OTHER),
  name: ToolName.VEHICLES_WATER,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const VEHICLES_AIR: Tool = {
  ...base(ToolCategory.OTHER),
  name: ToolName.VEHICLES_AIR,
  cost: { value: 0, currency: MoneyType.GOLD },
  weight: 0,
};

export const TOOLS_2014: Tool[] = [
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
  VEHICLES_LAND,
  VEHICLES_WATER,
  VEHICLES_AIR,
];

export function getToolsByCategory(categories?: ToolCategory[]) {
  return TOOLS_2014.filter(
    (tool) => !categories || categories.includes(tool.category),
  );
}

export function getToolsChoices(
  section: keyof Choices,
  times: number,
  categories?: ToolCategory[],
): OptionGroup {
  return {
    section,
    type: "tools",
    isInfinite: false,
    options: getToolsByCategory(categories).map((tool) => ({
      value: tool.name,
      text: tool.name,
    })),
    upgrades: { times },
  };
}
