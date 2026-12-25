import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import type { Choices } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import DescriptionText from "~dtos/utils/DescriptionText";
import { LimitedUse } from "./limited-use.type";

export interface OptionGroup {
  section: keyof Choices;
  type: string;
  isInfinite: boolean;
  options: (Option | DescribedOption | SpellOption)[];
  upgrades: { level?: number; times: number };
  uses?: LimitedUse;
}

export interface Option {
  value: string;
  text: string;
  className?: ClassName;
}

export interface SectionedOptions {
  section: string;
  options: Option[];
}

export interface DescribedOption extends Option, DescriptionText {}

// Its description is loaded on demand from the spell name.
export interface SpellOption extends Option {
  spellName: SpellName;
}
