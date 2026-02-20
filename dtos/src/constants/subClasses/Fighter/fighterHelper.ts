import { MANEUVERS } from "~dtos/enums/maneuver/maneuver";
import { Option } from "~dtos/types/options";

export function mapManeuver(): Option[] {
  return MANEUVERS.map((maneuver) => ({
    text: maneuver.name,
    value: maneuver.name,
    ...maneuver,
  }));
}
