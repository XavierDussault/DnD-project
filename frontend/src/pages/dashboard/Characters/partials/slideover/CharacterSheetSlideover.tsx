import Slideover from "@/components/Base/Headless/Slideover";
import {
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

export function CharacterSheetSlideoverProvider({ children }: Props) {
  const [activeSlider, setActiveSlider] =
    useState<CharacterSheetSlideoverState | null>(null);
  const [panelOffset, setPanelOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const panelOffsetRef = useRef(0);
  const dragLockedRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);

  const closeThreshold = 120;

  const resetDragState = () => {
    setPanelOffset(0);
    panelOffsetRef.current = 0;
    setIsDragging(false);
    dragStartRef.current = null;
    dragLockedRef.current = false;
    pointerIdRef.current = null;
  };

  const openSlider = useCallback((state: CharacterSheetSlideoverState) => {
    setActiveSlider(state);
    resetDragState();
  }, []);

  const closeSlider = useCallback(() => {
    setActiveSlider(null);
    resetDragState();
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    pointerIdRef.current = event.pointerId;
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
    };
    dragLockedRef.current = false;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || pointerIdRef.current !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - dragStartRef.current.x;
    const deltaY = event.clientY - dragStartRef.current.y;

    if (!dragLockedRef.current) {
      if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
        return;
      }

      dragLockedRef.current = Math.abs(deltaX) > Math.abs(deltaY);
      setIsDragging(dragLockedRef.current);
    }

    if (!dragLockedRef.current) {
      return;
    }

    const nextOffset = Math.max(0, deltaX);
    panelOffsetRef.current = nextOffset;
    setPanelOffset(nextOffset);

    if (nextOffset > 0) {
      event.preventDefault();
    }
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || pointerIdRef.current !== event.pointerId) {
      return;
    }

    const shouldClose = panelOffsetRef.current >= closeThreshold;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (shouldClose) {
      closeSlider();
      return;
    }

    resetDragState();
  };

  const value = useMemo(
    () => ({
      openSlider,
      closeSlider,
      isOpen: Boolean(activeSlider),
    }),
    [activeSlider, closeSlider, openSlider],
  );

  return (
    <CharacterSheetSlideoverContext.Provider value={value}>
      {children}
      <Slideover
        open={Boolean(activeSlider)}
        onClose={closeSlider}
        size={activeSlider?.size ?? "md"}
        className="xs:min-w-85 flex min-w-80"
      >
        <Slideover.Panel
          className="relative flex min-h-0 flex-1 flex-col"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          style={{
            transform: `translateX(${panelOffset}px)`,
            transition: isDragging ? "none" : "transform 220ms ease-out",
            touchAction: "pan-y",
          }}
        >
          <div className="h-8 border-x-2 border-x-theme-1 bg-[#fefefe]"></div>
          <div
            className="xs:min-w-85 h-full min-w-80 overflow-auto border-x-2 border-x-theme-1 bg-[#fefefe] px-2.5 pb-4 pt-0 text-[#12181c]"
            data-scrollable-container="true"
          >
            <div className="h-full">
              <div>
                {activeSlider?.title && (
                  <Slideover.Title>
                      <div className="flex items-center">
                        <h1 className="m-0 flex-1 font-roboto-condensed text-lg font-bold leading-[1.2]">
                          {activeSlider.title}
                        </h1>
                      </div>
                  </Slideover.Title>
                )}
                <Slideover.Description>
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
