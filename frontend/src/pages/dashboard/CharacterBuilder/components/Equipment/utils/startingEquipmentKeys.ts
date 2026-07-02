const CLASS_GROUP_PREFIX = "starting-equipment-class-group";
const BACKGROUND_GROUP_PREFIX = "starting-equipment-background-group";

export const buildClassStartingEquipmentItemKey = (
  groupIndex: number,
  itemIndex: number,
) => `${CLASS_GROUP_PREFIX}-${groupIndex}-item-${itemIndex}`;

export const buildBackgroundStartingEquipmentItemKey = (
  groupIndex: number,
  itemIndex: number,
) => `${BACKGROUND_GROUP_PREFIX}-${groupIndex}-item-${itemIndex}`;

export { BACKGROUND_GROUP_PREFIX, CLASS_GROUP_PREFIX };
