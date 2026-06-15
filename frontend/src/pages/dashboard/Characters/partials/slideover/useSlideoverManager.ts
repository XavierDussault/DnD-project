// useSlideoverManager.ts
import { useCallback } from "react";
import { useCharacterSheetSlideover } from "./useCharacterSheetSlideover";
import { useSlideoverContent } from "./useSlideoverContent";

interface SlideoverConfig {
  title: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  deps: React.DependencyList;
}

export function useSlideoverManager(config: SlideoverConfig) {
  const { openSlider } = useCharacterSheetSlideover();

  useSlideoverContent(
    {
      title: config.title,
      content: config.content,
      footer: config.footer,
    },
    config.deps,
  );

  return useCallback(() => {
    openSlider({
      title: config.title,
      content: config.content,
      footer: config.footer,
    });
  }, [openSlider, config.title, config.content, config.footer]);
}
