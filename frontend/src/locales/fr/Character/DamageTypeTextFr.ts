import DamageTypeText from "@/locales/interfaces/Character/DamageTypeText";
import { DamageType } from "~dtos/enums/damage-type";

export const DamageTypeTextFr: DamageTypeText = {
  [DamageType.ACID]: "Acide",
  [DamageType.BLUDGEONING]: "Contondant",
  [DamageType.COLD]: "Froid",
  [DamageType.FIRE]: "Feu",
  [DamageType.FORCE]: DamageType.FORCE,
  [DamageType.HEALING]: "Soin",
  [DamageType.LIGHTNING]: "Foudre",
  [DamageType.NECROTIC]: "Nécrotique",
  [DamageType.PIERCING]: "Perçant",
  [DamageType.POISON]: DamageType.POISON,
  [DamageType.PSYCHIC]: "Psychique",
  [DamageType.RADIANT]: DamageType.RADIANT,
  [DamageType.SLASHING]: "Tranchant",
  [DamageType.THUNDER]: "Tonnerre",
  [DamageType.NONE]: "Aucun",
};
