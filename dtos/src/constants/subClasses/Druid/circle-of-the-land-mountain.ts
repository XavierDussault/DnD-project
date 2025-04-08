import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_MOUNTAIN: SubClass =
  createCircleOfTheLandSubclass(SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN, [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.SPIDER_CLIMB, SpellName.SPIKE_GROWTH],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.LIGHTNING_BOLT, SpellName.MELD_INTO_STONE],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.STONE_SHAPE, SpellName.STONESKIN],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.PASSWALL, SpellName.WALL_OF_STONE],
    },
  ]);
