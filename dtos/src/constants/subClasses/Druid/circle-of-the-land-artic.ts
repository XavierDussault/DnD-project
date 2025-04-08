import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_ARTIC: SubClass = createCircleOfTheLandSubclass(
  SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
  [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.HOLD_PERSON, SpellName.SPIKE_GROWTH],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.SLEET_STORM, SpellName.SLOW],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.FREEDOM_OF_MOVEMENT, SpellName.ICE_STORM],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.COMMUNE_WITH_NATURE, SpellName.CONE_OF_COLD],
    },
  ],
);
