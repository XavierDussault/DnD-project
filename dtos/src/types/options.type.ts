import type { Choices } from "~dtos/dto/character-dto";
import DescriptionText from "~dtos/utils/DescriptionText";
import { LimitedUse } from "./limited-use.type";

export interface OptionGroup {
  section: keyof Choices;
  type: string;
  isInfinite: boolean;
  options: (Option | DescribedOption)[];
  upgrades: { level?: number; times: number };
  uses?: LimitedUse;
}

export interface Option {
  value: string;
  text: string;
}

export interface SectionedOptions {
  section: string;
  options: Option[];
}

export interface DescribedOption extends Option, DescriptionText {}
