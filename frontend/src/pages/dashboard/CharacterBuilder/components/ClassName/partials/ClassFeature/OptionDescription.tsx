import { useState } from "react";

import Paragraph from "../../../Paragraph";
import Lucide from "@/components/Base/Lucide";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

interface Props {
  readonly lang: string;
  readonly detailText: string;
  readonly description?: ExplanationSectionText;
}

function OptionDescription({
  lang,
  detailText,
  description = undefined,
}: Props) {
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

  return (
    <div className="mt-3.5">
      <div
        className="mb-3.5 flex cursor-pointer items-center bg-transparent p-0"
        onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
        role="switch"
        aria-checked={isDescriptionOpen}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsDescriptionOpen(!isDescriptionOpen);
          }
        }}
      >
        <div className="flex min-w-0 flex-1 items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-1 items-center text-[12px] font-bold leading-[1.1]">
              {detailText}
            </div>
          </div>
        </div>
        <div className="mx-2 flex size-[18px] min-w-[18px] cursor-pointer items-center">
          <span
            className={`transition-transform duration-200 ${
              isDescriptionOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            <Lucide icon="ChevronDown" />
          </span>
        </div>
      </div>

      {isDescriptionOpen &&
        description?.paragraphs.map((paragraph, index) => {
          const key = `feat-description-paragraph-${lang}${index}`;
          return <Paragraph key={key} paragraph={paragraph} />;
        })}
    </div>
  );
}

export default OptionDescription;
