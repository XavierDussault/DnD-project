import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_COAST: SubClass = createCircleOfTheLandSubclass(
  SubClassName.CIRCLE_OF_THE_LAND_COAST,
  [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.MIRROR_IMAGE, SpellName.MISTY_STEP],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.WATER_BREATING, SpellName.WATER_WALK],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.CONTROL_WATER, SpellName.FREEDOM_OF_MOVEMENT],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.CONJURE_ELEMENTAL, SpellName.SCRYING],
    },
  ],
);
