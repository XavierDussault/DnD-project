import Lucide from "@/components/Base/Lucide";

export default function CharacterBuilderNavigationButton({
  href,
  isDisabled,
  side,
  text,
}: Readonly<{
  href?: string;
  isDisabled: boolean;
  side: "previous" | "next";
  text: string;
}>) {
  const isPrevious = side === "previous";

  return (
    <a
      href={href}
      onClick={(e) => {
        if (isDisabled) {
          e.preventDefault();
        }
      }}
    >
      <div
        className={`top-61.25 absolute hidden cursor-pointer items-center rounded-[3px] bg-[#1c9aef] text-white opacity-40 transition-all duration-200 hover:opacity-100 ${
          isPrevious
            ? "md:left-[calc(5%-2.5rem)] lg:left-[calc(12.5%-5rem)]"
            : "md:right-[calc(5%-2.5rem)] lg:right-[calc(12.5%-5rem)]"
        } ${
          href && !isDisabled ? "" : "bg-[#eaeaea] text-[#777777]"
        } md:inline-flex`}
      >
        {isPrevious ? (
          <>
            <div className="size-8.75 flex items-center justify-center">
              <Lucide icon="ChevronLeft" strokeWidth={4} size={30} />
            </div>
            <div className="hover:max-w-50 box-content max-w-0 overflow-hidden text-center text-xs uppercase transition-all duration-200 hover:mr-2.5">
              {text}
            </div>
          </>
        ) : (
          <>
            <div className="hover:max-w-50 box-content max-w-0 overflow-hidden text-center text-xs uppercase transition-all duration-200 hover:ml-2.5">
              {text}
            </div>
            <div className="size-8.75 flex items-center justify-center">
              <Lucide icon="ChevronRight" strokeWidth={4} size={30} />
            </div>
          </>
        )}
      </div>
    </a>
  );
}
