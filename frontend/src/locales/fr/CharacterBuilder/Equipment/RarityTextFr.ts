import RarityText from "@/locales/interfaces/CharacterBuilder/Equipment/RarityText";
import { Rarity } from "~dtos/enums/equipment/rarity";

export const RarityTextFr: RarityText = {
  [Rarity.COMMON]: "Commun",
  [Rarity.UNCOMMON]: "Peu commun",
  [Rarity.RARE]: "Rare",
  [Rarity.VERY_RARE]: "Très rare",
  [Rarity.LEGENDARY]: "Légendaire",
  [Rarity.ARTIFACT]: "Artéfact",
};
