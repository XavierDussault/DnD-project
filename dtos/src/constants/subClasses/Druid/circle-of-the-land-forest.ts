import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_FOREST: SubClass =
  createCircleOfTheLandSubclass(SubClassName.CIRCLE_OF_THE_LAND_FOREST, [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.BARKSKIN, SpellName.SPIDER_CLIMB],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.CALL_LIGHTNING, SpellName.PLANT_GROWTH],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.DIVINATION, SpellName.FREEDOM_OF_MOVEMENT],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.COMMUNE_WITH_NATURE, SpellName.TREE_STRIDE],
    },
  ]);
