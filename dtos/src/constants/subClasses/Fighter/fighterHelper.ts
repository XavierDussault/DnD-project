import { MANEUVERS } from "~dtos/enums/maneuver/maneuver";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { ActionGrant } from "~dtos/types/action-grant";
import { Option } from "~dtos/types/options.type";
import { getActionGrantsForChosenOptions } from "~dtos/utils/commonUtils";

export function mapManeuver(): Option[] {
  return MANEUVERS.map((maneuver) => ({
    text: maneuver.name,
    value: maneuver.name,
    ...maneuver,
  }));
}

export const getManeuversActionGrants = (key: string): ActionGrant[] =>
  getActionGrantsForChosenOptions(
    MANEUVERS,
    `maneuver.${key}`,
    SharedResourceId.SUPERIORITY_DICE,
  );
