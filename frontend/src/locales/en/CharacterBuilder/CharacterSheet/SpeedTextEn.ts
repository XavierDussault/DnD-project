import SpeedText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SpeedText";
import { FormsTextEn } from "../../FormsTextEn";
import { SpeedTypeTextEn } from "./SpeedTypeTextEn";

export const SpeedTextEn: SpeedText = {
  speed: "Speed",
  speedTypes: SpeedTypeTextEn,
  feet: "ft.",
  slideover: {
    customizationTitle: "Customize",
    sourcePlaceholder: "Enter Source Notes...",
    selectOptions: FormsTextEn,
    overrideSpeeds: "Override Speeds",
    setMovementDisplay: "Set Movement Display",
    description:
      "Every character has a speed, which is the distance in feet that the character can walk in 1 round. This number assumes short bursts of energetic movement in the midst of a life-threatening situation.",
    otherSpeedDescription:
      "While climbing or swimming, each foot of movement costs 1 extra foot (2 extra feet in difficult terrain), unless a creature has a climbing or swimming speed. At the DM’s option, climbing a slippery vertical surface or one with few handholds requires a successful Strength (Athletics) check. Similarly, gaining any distance in rough water might require a successful Strength (Athletics) check.",
    usingStrength: "Your Strength determines how far you can jump",
    longJump:
      "<strong>Long Jump.</strong> When you make a long jump, you cover a number of feet up to your Strength score if you move at least 10 feet on foot immediately before the jump. When you make a standing long jump, you can leap only half that distance. Either way, each foot you clear on the jump costs a foot of movement.",
    jumpingRule:
      "This rule assumes that the height of your jump doesn't matter, such as a jump across a stream or chasm. At your DM's option, you must succeed on a DC 10 Strength (Athletics) check to clear a low obstacle (no taller than a quarter of the jump's distance), such as a hedge or low wall. Otherwise, you hit it.",
    jumpLanding:
      "When you land in difficult terrain, you must succeed on a DC 10 Dexterity (Acrobatics) check to land on your feet. Otherwise, you land prone.",
    highJump:
      "<strong>High Jump.</strong> When you make a high jump, you leap into the air a number of feet equal to 3 + your Strength modifier (minimum of 0 feet) if you move at least 10 feet on foot immediately before the jump. When you make a standing high jump, you can jump only half that distance. Either way, each foot you clear on the jump costs a foot of movement. In some circumstances, your DM might allow you to make a Strength (Athletics) check to jump higher than you normally can.",
    reach:
      "You can extend your arms half your height above yourself during the jump. Thus, you can reach above you a distance equal to the height of the jump plus 1 1/2 times your height.",
    speedDistance: "Speed (ft.)",
  },
};
