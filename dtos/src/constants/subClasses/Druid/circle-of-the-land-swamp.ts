import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SubClass } from "~dtos/types/character-class.type";
import { createCircleOfTheLandSubclass } from "./druidHelper";

export const CIRCLE_OF_THE_LAND_SWAMP: SubClass = createCircleOfTheLandSubclass(
  SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
  [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.DARKNESS, SpellName.MELFS_ACID_ARROW],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.WATER_WALK, SpellName.STINKING_CLOUD],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.FREEDOM_OF_MOVEMENT, SpellName.LOCATE_CREATURE],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.INSECT_PLAGUE, SpellName.SCRYING],
    },
  ],
);
