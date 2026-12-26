import { useEffect, useMemo } from "react";
import type { CharacterSheetSlideoverState } from "./CharacterSheetSlideover.context";
import { useCharacterSheetSlideover } from "./useCharacterSheetSlideover";

export function useSlideoverContent(
  config: Partial<CharacterSheetSlideoverState>,
  activeKey: string,
  dependencies: React.DependencyList,
) {
  const {
    updateSlider,
    isOpen,
    activeKey: currentActiveKey,
  } = useCharacterSheetSlideover();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const stableConfig = useMemo(() => config, dependencies);

  useEffect(() => {
    if (isOpen && currentActiveKey === activeKey) {
      updateSlider(stableConfig);
    }
  }, [isOpen, currentActiveKey, activeKey, stableConfig, updateSlider]);
}
