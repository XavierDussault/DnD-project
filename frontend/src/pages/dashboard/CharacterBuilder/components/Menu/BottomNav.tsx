import useNavigationData from "@/pages/dashboard/Characters/hooks/useNavigationData";

interface Props {
  readonly navButtonText: { previous: string; next: string };
}

export default function BottomNav({ navButtonText }: Props) {
  const { page, characterId, previousPage, nextPage, canNavigate } =
    useNavigationData();
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 flex justify-end bg-[#333333] md:hidden">
      <a
        className={`border-l-2 border-[#585858] px-5 py-2.5 font-roboto-condensed text-sm font-bold uppercase text-white visited:text-white ${
          previousPage && canNavigate
            ? ""
            : "text-[#888888] visited:text-[#888888]"
        }`}
        href={
          previousPage &&
          `/characters/builder/${characterId}/${previousPage}-${
            page?.includes("manage") ? "manage" : "help"
          }`
        }
        onClick={(e) => {
          if (!canNavigate) {
            e.preventDefault();
          }
        }}
      >
        &lt; {navButtonText.previous}
      </a>
      <a
        className={`border-l-2 border-[#585858] px-5 py-2.5 font-roboto-condensed text-sm font-bold uppercase text-white visited:text-white ${
          nextPage && canNavigate ? "" : "text-[#888888] visited:text-[#888888]"
        }`}
        href={
          nextPage &&
          `/characters/builder/${characterId}/${nextPage}-${
            page?.includes("manage") ? "manage" : "help"
          }`
        }
        onClick={(e) => {
          if (!canNavigate) {
            e.preventDefault();
          }
        }}
      >
        {navButtonText.next} &gt;
      </a>
    </div>
  );
}
