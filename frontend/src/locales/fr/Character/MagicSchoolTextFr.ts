import MagicSchoolText from "@/locales/interfaces/Character/MagicSchoolText";
import { SchoolOfMagicName } from "~dtos/enums/school-of-magic-name";

export const MagicSchoolTextFr: MagicSchoolText = {
  [SchoolOfMagicName.ABJURATION]: SchoolOfMagicName.ABJURATION,
  [SchoolOfMagicName.CONJURATION]: "Invocation",
  [SchoolOfMagicName.DIVINATION]: SchoolOfMagicName.DIVINATION,
  [SchoolOfMagicName.ENCHANTMENT]: "Enchantement",
  [SchoolOfMagicName.EVOCATION]: "Évocation",
  [SchoolOfMagicName.ILLUSION]: SchoolOfMagicName.ILLUSION,
  [SchoolOfMagicName.NECROMANCY]: "Nécromancie",
  [SchoolOfMagicName.TRANSMUTATION]: SchoolOfMagicName.TRANSMUTATION,
};
