import { ManeuverName } from "~dtos/enums/maneuver/maneuver-name";

type ManeuverText = {
  [key in ManeuverName]: string;
};

export default ManeuverText;
