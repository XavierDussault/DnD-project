import { createContext, type ReactNode } from "react";

type SliderSize = "sm" | "md" | "lg" | "xl";

export type CharacterSheetSlideoverState = {
  readonly title?: ReactNode;
  readonly content: ReactNode;
  readonly footer?: ReactNode;
  readonly size?: SliderSize;
};

export type CharacterSheetSlideoverContextValue = {
  readonly openSlider: (state: CharacterSheetSlideoverState) => void;
  readonly closeSlider: () => void;
  readonly isOpen: boolean;
};

export const CharacterSheetSlideoverContext = createContext<CharacterSheetSlideoverContextValue | null>(null);
