import { useEffect } from "react";
import type { CharacterSheetSlideoverState } from "./CharacterSheetSlideover.context";
import { useCharacterSheetSlideover } from "./useCharacterSheetSlideover";

export function useSlideoverContent(
  config: Partial<CharacterSheetSlideoverState>,
  activeKey: string,
  dependencies: React.DependencyList,
) {
  const { updateSlider, isOpen, activeKey: currentActiveKey } = useCharacterSheetSlideover();

  useEffect(() => {
    if (isOpen && currentActiveKey === activeKey) {
      updateSlider(config);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentActiveKey, activeKey, ...dependencies]);
}
