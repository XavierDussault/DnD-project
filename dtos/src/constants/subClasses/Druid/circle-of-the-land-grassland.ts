import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_GRASSLAND: SubClass =
  createCircleOfTheLandSubclass(SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND, [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.INVISIBILITY, SpellName.PASS_WITHOUT_TRACE],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.DAYLIGHT, SpellName.HASTE],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.DIVINATION, SpellName.FREEDOM_OF_MOVEMENT],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.DREAM, SpellName.INSECT_PLAGUE],
    },
  ]);
