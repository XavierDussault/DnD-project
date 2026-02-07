import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import Equipment from "../equipment";
import { TOOLS_2014 } from "../tool";
import { ADVENTURING_GEARS_2014 } from "./adventuring-gear-2014";
import { AMMUNITIONS_2014 } from "./ammunition-2014";
import { ARCANE_FOCUSES_2014 } from "./arcane-focus-2014";
import { ARMORS_2014 } from "./armor-2014";
import { DRUIDIC_FOCUSES_2014 } from "./druidic-focus-2014";
import { GEMSTONES_2014 } from "./gemstone-2014";
import { HOLY_SYMBOLS_2014 } from "./holy-symbol-2014";
import { MOUNTS_2014 } from "./mount-2014";
import { PACKS_2014 } from "./pack-2014";
import { POISONS_2014 } from "./poison-2014";
import { POTIONS_2014 } from "./potion-2014";
import { RINGS_2014 } from "./ring-2014";
import { RODS_2014 } from "./rod-2014";
import { SCROLLS_2014 } from "./scrolls-2014";
import { STAFFS_2014 } from "./staff-2014";
import { VEHICLES_2014 } from "./vehicles-2014";
import { WANDS_2014 } from "./wand-2014";
import { WEAPONS_2014 } from "./weapons-2014";
import { ITEMS_2014 } from "./wondrous-item/wondrous-item-2014";

export const EQUIPMENT_2014: Equipment[] = [
  ITEMS_2014,
  ADVENTURING_GEARS_2014,
  AMMUNITIONS_2014,
  ARCANE_FOCUSES_2014,
  DRUIDIC_FOCUSES_2014,
  ARMORS_2014,
  GEMSTONES_2014,
  HOLY_SYMBOLS_2014,
  MOUNTS_2014,
  PACKS_2014,
  POISONS_2014,
  POTIONS_2014,
  RINGS_2014,
  RODS_2014,
  SCROLLS_2014,
  STAFFS_2014,
  TOOLS_2014.filter(
    (tool) =>
      ![
        ToolName.VEHICLES_LAND,
        ToolName.VEHICLES_WATER,
        ToolName.VEHICLES_AIR,
      ].includes(tool.name as ToolName),
  ),
  VEHICLES_2014,
  WANDS_2014,
  WEAPONS_2014,
].flat();
