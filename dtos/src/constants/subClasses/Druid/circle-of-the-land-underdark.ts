import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_UNDERDARK: SubClass =
  createCircleOfTheLandSubclass(SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK, [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.SPIDER_CLIMB, SpellName.WEB],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.GASEOUS_FORM, SpellName.STINKING_CLOUD],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.GREATER_INVISIBILITY, SpellName.STONE_SHAPE],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.CLOUDKILL, SpellName.INSECT_PLAGUE],
    },
  ]);
