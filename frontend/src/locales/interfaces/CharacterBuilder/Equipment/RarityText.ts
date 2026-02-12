import { Rarity } from "~dtos/enums/equipment/rarity";

type RarityText = {
  [key in Rarity]: string;
};

export default RarityText;
