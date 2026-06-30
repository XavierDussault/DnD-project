import ConditionText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ConditionText";
import { Condition } from "~dtos/enums/conditions";

export const ConditionTextFr: ConditionText = {
  [Condition.BLINDED]: "Aveuglé",
  [Condition.CHARMED]: "Charmé",
  [Condition.DEAFENED]: "Assourdi",
  [Condition.FRIGHTENED]: "Terrorisé",
  [Condition.GRAPPLED]: "Agrippé",
  [Condition.INCAPACITATED]: "Neutralisé",
  [Condition.INVISIBLE]: "Invisible",
  [Condition.PARALYZED]: "Paralysé",
  [Condition.PETRIFIED]: "Pétrifié",
  [Condition.POISONED]: "Empoisonné",
  [Condition.PRONE]: "À terre",
  [Condition.RESTRAINED]: "Restreint",
  [Condition.STUNNED]: "Étourdi",
  [Condition.UNCONSCIOUS]: "Inconscient",
};
