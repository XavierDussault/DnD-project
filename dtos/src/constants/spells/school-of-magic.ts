import { SchoolOfMagicName } from "~dtos/enums/school-of-magic-name";

export interface SchoolOfMagic {
  name: SchoolOfMagicName;
  imageUrl: string;
}

export const ABJURATION: SchoolOfMagic = {
  name: SchoolOfMagicName.ABJURATION,
  imageUrl: "https://dndbeyond.com/attachments/2/707/abjuration.png",
};
export const CONJURATION: SchoolOfMagic = {
  name: SchoolOfMagicName.CONJURATION,
  imageUrl: "https://dndbeyond.com/attachments/2/708/conjuration.png",
};
export const DIVINATION: SchoolOfMagic = {
  name: SchoolOfMagicName.DIVINATION,
  imageUrl: "https://dndbeyond.com/attachments/2/709/divination.png",
};
export const ENCHANTMENT: SchoolOfMagic = {
  name: SchoolOfMagicName.ENCHANTMENT,
  imageUrl: "https://dndbeyond.com/attachments/2/702/enchantment.png",
};
export const EVOCATION: SchoolOfMagic = {
  name: SchoolOfMagicName.EVOCATION,
  imageUrl: "https://dndbeyond.com/attachments/2/703/evocation.png",
};
export const ILLUSION: SchoolOfMagic = {
  name: SchoolOfMagicName.ILLUSION,
  imageUrl: "https://dndbeyond.com/attachments/2/704/illusion.png",
};
export const NECROMANCY: SchoolOfMagic = {
  name: SchoolOfMagicName.NECROMANCY,
  imageUrl: "https://dndbeyond.com/attachments/2/720/necromancy.png",
};
export const TRANSMUTATION: SchoolOfMagic = {
  name: SchoolOfMagicName.TRANSMUTATION,
  imageUrl: "https://dndbeyond.com/attachments/2/722/transmutation.png",
};
