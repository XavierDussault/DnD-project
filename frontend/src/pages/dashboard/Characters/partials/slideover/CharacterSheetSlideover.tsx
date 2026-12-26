import Slideover from "@/components/Base/Headless/Slideover";
import clsx from "clsx";
import {
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CharacterSheetSlideoverContext,
  type CharacterSheetSlideoverState,
} from "./CharacterSheetSlideover.context";

type Props = {
  readonly children: ReactNode;
};

const DRAG_START_THRESHOLD = 10;
const CLOSE_THRESHOLD = 120;

export function CharacterSheetSlideoverProvider({ children }: Props) {
  const [activeSlider, setActiveSlider] =
    useState<CharacterSheetSlideoverState | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const [panelOffset, setPanelOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const panelOffsetRef = useRef(0);

  const dragLockedRef = useRef(false);
  const didDragRef = useRef(false);
  // highlight-start
  const scrollableRef = useRef<HTMLDivElement | null>(null);
  // highlight-end

  const resetDragState = () => {
    setPanelOffset(0);
    panelOffsetRef.current = 0;
    setIsDragging(false);
    dragStartRef.current = null;
    pointerIdRef.current = null;
    dragLockedRef.current = false;
    didDragRef.current = false;
    // highlight-start
    if (scrollableRef.current) {
      scrollableRef.current.style.touchAction = "pan-y";
    }
    // highlight-end
  };

  const openSlider = useCallback((state: CharacterSheetSlideoverState) => {
    setActiveSlider(state);
    setActiveKey(state.activeKey ?? null);
    resetDragState();
  }, []);

  const updateSlider = useCallback(
    (updates: Partial<CharacterSheetSlideoverState>) => {
      setActiveSlider((prev) => (prev ? { ...prev, ...updates } : null));
    },
    [],
  );

  const closeSlider = useCallback(() => {
    setActiveSlider(null);
    setActiveKey(null);
    resetDragState();
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button === 0) {
      pointerIdRef.current = event.pointerId;
      dragStartRef.current = { x: event.clientX, y: event.clientY };
      dragLockedRef.current = false;
      didDragRef.current = false;
      setIsDragging(false);
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current && pointerIdRef.current === event.pointerId) {
      const deltaX = event.clientX - dragStartRef.current.x;
      const deltaY = event.clientY - dragStartRef.current.y;

      if (!dragLockedRef.current) {
        if (
          Math.abs(deltaX) < DRAG_START_THRESHOLD &&
          Math.abs(deltaY) < DRAG_START_THRESHOLD
        ) {
          return;
        }

        const isHorizontalDrag = Math.abs(deltaX) > Math.abs(deltaY);
        dragLockedRef.current = isHorizontalDrag;

        if (!isHorizontalDrag) {
          // highlight-start
          // Geste vertical confirmé → le conteneur scroll normalement
          if (scrollableRef.current) {
            scrollableRef.current.style.touchAction = "pan-y";
          }
          // highlight-end
          return;
        }

        // highlight-start
        // Geste horizontal confirmé → bloquer le scroll natif pour
        // que les pointermove continuent d'arriver
        if (scrollableRef.current) {
          scrollableRef.current.style.touchAction = "none";
        }
        // highlight-end
        setIsDragging(true);
      }

      if (!dragLockedRef.current) {
        return;
      }

      const nextOffset = Math.max(0, deltaX);
      panelOffsetRef.current = nextOffset;
      setPanelOffset(nextOffset);

      if (nextOffset > DRAG_START_THRESHOLD) {
        didDragRef.current = true;
      }

      event.preventDefault();
    }
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || pointerIdRef.current !== event.pointerId) {
      return;
    }

    // highlight-start
    // Restaurer le scroll vertical dans tous les cas
    if (scrollableRef.current) {
      scrollableRef.current.style.touchAction = "pan-y";
    }
    // highlight-end

    const shouldClose = panelOffsetRef.current >= CLOSE_THRESHOLD;

    if (shouldClose) {
      closeSlider();
      return;
    }

    setPanelOffset(0);
    panelOffsetRef.current = 0;
    setIsDragging(false);
    dragStartRef.current = null;
    pointerIdRef.current = null;
    dragLockedRef.current = false;

    setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      event.preventDefault();
      didDragRef.current = false;
    }
  };

  const value = useMemo(
    () => ({
      openSlider,
      closeSlider,
      updateSlider,
      activeKey,
      isOpen: Boolean(activeSlider),
    }),
    [activeSlider, closeSlider, openSlider, updateSlider, activeKey],
  );

  return (
    <CharacterSheetSlideoverContext.Provider value={value}>
      {children}

      <Slideover
        open={Boolean(activeSlider)}
        onClose={closeSlider}
        size="md"
        showBackdrop={false}
        className="xs:w-85 flex w-80"
      >
        <Slideover.Panel
          className="relative flex min-h-0 flex-1 flex-col"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={handleClickCapture}
          style={{
            transform: `translateX(${panelOffset}px)`,
            transition: isDragging ? "none" : "transform 220ms ease-out",
            // highlight-start
            // Plus de touchAction ici — géré dynamiquement sur le conteneur interne
            // highlight-end
          }}
        >
          {/* highlight-start */}
          <div className="h-6 border-x-2 border-x-theme-1 bg-[#fefefe]"></div>
          <div
            ref={scrollableRef}
            className="xs:w-85 h-full w-80 overflow-auto border-x-2 border-x-theme-1 bg-[#fefefe] px-2.5 pb-4 pt-0 text-[#12181c]"
            data-scrollable-container="true"
            style={{ touchAction: "pan-y" }}
          >
            {/* highlight-end */}
            <div className="h-full">
              <div className="pb-8">
                {activeSlider?.title && (
                  <Slideover.Title>
                    <div className="flex items-center">
                      {activeSlider.titlePreview && (
                        <div className="min-w-0 self-start">
                          {activeSlider.titlePreview}
                        </div>
                      )}
                      <h1 className="m-0 flex-1 font-roboto-condensed text-lg font-bold leading-[1.2]">
                        {activeSlider.title}
                      </h1>
                    </div>
                  </Slideover.Title>
                )}

                <Slideover.Description
                  className={clsx(
                    "[&_p]:mb-3.75 [&_h2]:my-2.5 [&_h2]:font-roboto-condensed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:uppercase [&_p]:mx-0 [&_p]:mt-0",
                    "prose-blockquote:mx-0.5 prose-blockquote:my-2 prose-blockquote:mb-1 prose-blockquote:border-x prose-blockquote:border-y-4",
                    "prose-blockquote:border-x-[#f0f0f0] prose-blockquote:bg-[#fafafb] prose-blockquote:px-3.5 prose-blockquote:pb-0.5 prose-blockquote:pt-3 prose-blockquote:text-[0.8125rem] prose-blockquote:font-normal prose-blockquote:not-italic",
                    "*:prose-blockquote:border-y-[hsla(206,7%,57%,.451)]",
                    "[&_blockquote_p:first-of-type]:before:content-none [&_blockquote_p:first-of-type]:after:content-none",
                    "[&_h5]:my-4 [&_h5]:font-roboto-condensed [&_h5]:text-sm [&_h5]:font-bold",
                  )}
                >
                  {activeSlider?.content}
                </Slideover.Description>

                {activeSlider?.footer && (
                  <Slideover.Footer>{activeSlider.footer}</Slideover.Footer>
                )}
              </div>
            </div>
          </div>
        </Slideover.Panel>
      </Slideover>
    </CharacterSheetSlideoverContext.Provider>
  );
}
