import { ToolCategory } from "~dtos/enums/tools/tool-category";

export default interface ToolsText {
  [ToolCategory.ARTISAN]: string;
  [ToolCategory.INSTRUMENTS]: string;
  [ToolCategory.GAMING]: string;
  [ToolCategory.OTHER]: string;

  // Artisan tools
  "Alchemist's Supplies": string;
  "Brewer's Supplies": string;
  "Calligrapher's Supplies": string;
  "Carpenter's tools": string;
  "Cartographer's tools": string;
  "Cobbler's tools": string;
  "Cook's Utensils": string;
  "Glassblower's tools": string;
  "Jeweler's tools": string;
  "Leatherworker's tools": string;
  "Mason's tools": string;
  "Painter's Supplies": string;
  "Potter's tools": string;
  "Smith's tools": string;
  "Tinker's tools": string;
  "Weaver's tools": string;
  "Woodcarver's tools": string;

  // Gaming sets
  "Dice set": string;
  "Dragonchess set": string;
  "Playing card set": string;
  "Three-Dragon Ante set": string;

  // Musical instruments
  Bagpipes: string;
  Drum: string;
  Dulcimer: string;
  Flute: string;
  Lute: string;
  Lyre: string;
  Horn: string;
  "Pan flute": string;
  Shawm: string;
  Viol: string;

  // Other tools
  "Thieves' tools": string;
  "Disguise kit": string;
  "Forgery kit": string;
  "Herbalism kit": string;
  "Navigator's tools": string;
  "Poisoner's kit": string;
  "Vehicles (Land)": string;
  "Vehicles (Water)": string;
}
