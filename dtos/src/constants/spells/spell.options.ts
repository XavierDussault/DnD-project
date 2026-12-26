import { Choices } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { OptionGroup } from "~dtos/types/options.type";
import Spell from "~dtos/types/spell.type";
import {
  filterHigherLevels,
  filterPreciseLevelsSpells,
  filterSpellClass,
} from "~dtos/utils/spellsUtils";
import { ALL_SPELLS } from "./spell";

export const RITUAL_SPELLS_OPTION_TYPE = "ritualSpells";

export function getFilteredSpells(filters?: {
  className?: ClassName;
  levels?: number[];
  maxLevel?: number;
  otherFilters?: (spell: Spell) => boolean;
}) {
  return ALL_SPELLS.filter(
    (spell) =>
      filterPreciseLevelsSpells(spell, filters?.levels) &&
      filterSpellClass(spell, filters?.className) &&
      filterHigherLevels(spell, filters?.maxLevel) &&
      (!filters?.otherFilters || filters.otherFilters(spell)),
  );
}

export function getSpellsChoices(
  section: keyof Choices,
  times: number,
  filters?: {
    className?: ClassName;
    levels?: number[];
    otherFilters?: (spell: Spell) => boolean;
  },
): OptionGroup {
  return {
    section,
    type: "spell",
    isInfinite: false,
    options: getFilteredSpells(filters).map((spell) => ({
      className: filters?.className,
      value: spell.name,
      text: spell.name,
      spellName: spell.name,
    })),
    upgrades: { times },
  };
}
