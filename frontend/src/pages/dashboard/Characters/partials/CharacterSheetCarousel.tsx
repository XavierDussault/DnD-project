import useEmblaCarousel from "embla-carousel-react";
import type { CharacterSheetPage } from "./CharacterSheetPages";

interface Props {
  readonly pages: readonly Pick<CharacterSheetPage, "key" | "content">[];
  readonly className: string;
  readonly gapClassName: string;
}

export default function CharacterSheetCarousel({
  pages,
  className,
  gapClassName,
}: Props) {
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    loop: true,
  });

  return (
    <div className={className} ref={emblaRef}>
      <div className={`flex w-full ${gapClassName}`}>
        {pages.map((page) => (
          <div key={page.key} className="relative min-w-0 flex-[0_0_100%]">
            {page.content}
          </div>
        ))}
      </div>
    </div>
  );
}
