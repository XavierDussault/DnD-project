import { useEffect } from "react";
import type { CharacterSheetSlideoverState } from "./CharacterSheetSlideover.context";
import { useCharacterSheetSlideover } from "./useCharacterSheetSlideover";

export function useSlideoverContent(
  config: Partial<CharacterSheetSlideoverState>,
  dependencies: React.DependencyList,
) {
  const { updateSlider, isOpen } = useCharacterSheetSlideover();

  useEffect(() => {
    if (isOpen) {
      updateSlider(config);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencies]);
}
