import { SubClass } from "~dtos/types/character-class.type";
import { BARBARIAN_SUBCLASSES } from "./Barbarian/barbarian-subclasses";
import { BARD_SUBCLASSES } from "./Bard/bard-subclasses";
import { CLERIC_SUBLASSES } from "./Cleric/cleric-subclasses";
import { DRUID_SUBCLASSES } from "./Druid/druid-subclasses";
import { FIGHTER_SUBCLASSES } from "./Fighter/fighter-subclasses";
import { MONK_SUBCLASSES } from "./Monk/monk-subclasses";
import { PALADIN_SUBLASSES } from "./Paladin/paladin-subclasses";
import { RANGER_SUBCLASSES } from "./Ranger/ranger-subclasses";
import { ROGUE_SUBCLASSES } from "./Rogue/rogue-subclasses";
import { SORCERER_SUBCLASSES } from "./Sorcerer/sorcerer-subclasses";
import { WARLOCK_SUBCLASSES } from "./Warlock/warlock-subclasses";
import { WIZARD_SUBCLASSES } from "./Wizard/wizard-subclasses";

export const SUBCLASSES: SubClass[] = [
  BARBARIAN_SUBCLASSES,
  BARD_SUBCLASSES,
  CLERIC_SUBLASSES,
  DRUID_SUBCLASSES,
  FIGHTER_SUBCLASSES,
  MONK_SUBCLASSES,
  PALADIN_SUBLASSES,
  RANGER_SUBCLASSES,
  ROGUE_SUBCLASSES,
  SORCERER_SUBCLASSES,
  WARLOCK_SUBCLASSES,
  WIZARD_SUBCLASSES,
].flat();
