import { createContext, type ReactNode } from "react";

export type CharacterSheetSlideoverState = {
  readonly title?: ReactNode;
  readonly titlePreview?: ReactNode;
  readonly content: ReactNode;
  readonly footer?: ReactNode;
  readonly activeKey?: string | null;
};

export type CharacterSheetSlideoverContextValue = {
  readonly openSlider: (state: CharacterSheetSlideoverState) => void;
  readonly updateSlider: (
    config: Partial<CharacterSheetSlideoverState>,
  ) => void;
  readonly closeSlider: () => void;
  readonly isOpen: boolean;
  readonly activeKey?: string | null;
};

export const CharacterSheetSlideoverContext =
  createContext<CharacterSheetSlideoverContextValue | null>(null);
