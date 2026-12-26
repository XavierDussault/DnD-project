import { useContext } from "react";
import { CharacterSheetSlideoverContext } from "./CharacterSheetSlideover.context";

export function useCharacterSheetSlideover() {
  const context = useContext(CharacterSheetSlideoverContext);

  if (!context) {
    throw new Error(
      "useCharacterSheetSlideover must be used within CharacterSheetSlideoverProvider",
    );
  }

  return context;
}
