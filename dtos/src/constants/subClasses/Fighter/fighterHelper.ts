import { Option } from "~dtos/constants/classes/character-class";
import { MANEUVERS } from "~dtos/enums/maneuver/maneuver";

export function mapManeuver(): Option[] {
  return MANEUVERS.map((maneuver) => ({
    text: maneuver.name,
    value: maneuver.name,
    ...maneuver,
  }));
}
