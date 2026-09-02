// useSlideoverManager.ts
import { useCallback } from "react";
import { useCharacterSheetSlideover } from "./useCharacterSheetSlideover";
import { useSlideoverContent } from "./useSlideoverContent";

interface SlideoverConfig {
  title: React.ReactNode;
  titlePreview?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  deps: React.DependencyList;
}

export function useSlideoverManager(
  config: SlideoverConfig,
  activeKey: string,
) {
  const { openSlider } = useCharacterSheetSlideover();

  useSlideoverContent(
    {
      title: config.title,
      titlePreview: config.titlePreview,
      content: config.content,
      footer: config.footer,
      activeKey,
    },
    activeKey,
    config.deps,
  );

  return useCallback(() => {
    openSlider({
      title: config.title,
      titlePreview: config.titlePreview,
      content: config.content,
      footer: config.footer,
      activeKey,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openSlider, activeKey, ...config.deps]);
}
