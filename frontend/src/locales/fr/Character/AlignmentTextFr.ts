import AlignmentText from "@/locales/interfaces/Character/AlignmentText";
import { Alignment } from "~dtos/enums/alignment";

export const AlignmentTextFr: AlignmentText = {
  [Alignment.CHAOTIC_EVIL]: "Chaotique Mauvais",
  [Alignment.CHAOTIC_GOOD]: "Chaotique Bon",
  [Alignment.CHAOTIC_NEUTRAL]: "Chaotique Neutre",
  [Alignment.LAWFUL_EVIL]: "Loyal Mauvais",
  [Alignment.LAWFUL_GOOD]: "Loyal Bon",
  [Alignment.LAWFUL_NEUTRAL]: "Loyal Neutre",
  [Alignment.NEUTRAL]: "Neutre",
  [Alignment.NEUTRAL_EVIL]: "Neutre Mauvais",
  [Alignment.NEUTRAL_GOOD]: "Neutre Bon",
};
