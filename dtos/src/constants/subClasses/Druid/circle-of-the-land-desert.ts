import { SubClass } from "~dtos/constants/classes/character-class";
import { createCircleOfTheLandSubclass } from "./druidHelper";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export const CIRCLE_OF_THE_LAND_DESERT: SubClass =
  createCircleOfTheLandSubclass(SubClassName.CIRCLE_OF_THE_LAND_DESERT, [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.BLUR, SpellName.SILENCE],
    },
    {
      level: 5,
      action: "learn",
      spells: [
        SpellName.CREATE_FOOD_AND_WATER,
        SpellName.PROTECTION_FROM_ENERGY,
      ],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.BLIGHT, SpellName.HALLUCINATORY_TERRAIN],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.INSECT_PLAGUE, SpellName.WALL_OF_STONE],
    },
  ]);
