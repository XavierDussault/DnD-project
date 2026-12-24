import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useRef, useState } from "react";
import type { CharacterSheetPage } from "./CharacterSheetPages";

interface Props {
  readonly pages: readonly Pick<CharacterSheetPage, "key" | "content">[];
  readonly className: string;
  readonly gapClassName: string;
  readonly pageClassName?: string;
  readonly firstPageClassName?: string;
  readonly fitHeightToFirstPage?: boolean;
  readonly fullViewportWidth?: boolean;
}

export default function CharacterSheetCarousel({
  pages,
  className,
  gapClassName,
  pageClassName = "",
  firstPageClassName = "",
  fitHeightToFirstPage = false,
  fullViewportWidth = false,
}: Props) {
  const firstPageRef = useRef<HTMLDivElement>(null);
  const [viewportHeight, setViewportHeight] = useState<number>();
  const [viewportWidth, setViewportWidth] = useState<number>();

  useEffect(() => {
    if (!fitHeightToFirstPage) {
      return;
    }

    const firstPage = firstPageRef.current;
    if (!firstPage) {
      return;
    }

    const updateViewportWidth = () => {
      const nextWidth = document.documentElement.clientWidth;
      setViewportWidth((currentWidth) =>
        currentWidth === nextWidth ? currentWidth : nextWidth,
      );
    };
    if (fullViewportWidth) {
      updateViewportWidth();
      window.addEventListener("resize", updateViewportWidth);
    }

    const observer = new ResizeObserver(() => {
      const nextHeight = firstPage.clientHeight;
      setViewportHeight((currentHeight) =>
        currentHeight === nextHeight ? currentHeight : nextHeight,
      );
    });

    observer.observe(firstPage);
    return () => {
      observer.disconnect();
      if (fullViewportWidth) {
        window.removeEventListener("resize", updateViewportWidth);
      }
    };
  }, [fitHeightToFirstPage, fullViewportWidth, pages.length]);

  const [emblaRef] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    loop: true,
  });

  return (
    <div
      className={className}
      ref={emblaRef}
      style={
        !fitHeightToFirstPage
          ? undefined
          : {
              height: viewportHeight,
              width: fullViewportWidth ? viewportWidth : undefined,
            }
      }
    >
      <div
        className={
          fitHeightToFirstPage
            ? `flex size-full items-start ${gapClassName}`
            : `flex w-full ${gapClassName}`
        }
      >
        {pages.map((page, index) => (
          <div
            key={page.key}
            ref={index === 0 && fitHeightToFirstPage ? firstPageRef : undefined}
            className={`relative min-w-0 flex-[0_0_100%] ${pageClassName} ${index === 0 ? firstPageClassName : ""}`}
          >
            {page.content}
          </div>
        ))}
      </div>
    </div>
  );
}
