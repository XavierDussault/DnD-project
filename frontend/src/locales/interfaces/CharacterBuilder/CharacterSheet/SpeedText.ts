import FormsText from "../../FormsText";
import SpeedTypeText from "./SpeedTypeText";

export default interface SpeedText {
  speed: string;
  speedTypes: SpeedTypeText;
  feet: string;
  slideover: {
    customizationTitle: string;
    selectOptions: FormsText;
    overrideSpeeds: string;
    setMovementDisplay: string;
    description: string;
    otherSpeedDescription: string;
    usingStrength: string;
    longJump: string;
    jumpingRule: string;
    jumpLanding: string;
    highJump: string;
    reach: string;
    speedDistance: string;
    sourcePlaceholder: string;
  };
}
