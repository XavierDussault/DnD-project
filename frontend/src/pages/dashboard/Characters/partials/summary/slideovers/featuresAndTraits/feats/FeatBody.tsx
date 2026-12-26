import FeatureParagraphs from "@/pages/dashboard/CharacterBuilder/components/FeatureParagraphs";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

interface Props {
  readonly isOpen: boolean;
  readonly prerequisite?: string;
  readonly descriptions: ExplanationSectionText;
  readonly prerequisiteText: string;
  readonly lang: string;
}

export default function FeatBody({
  isOpen,
  prerequisite,
  descriptions,
  prerequisiteText,
  lang,
}: Props) {
  return (
    isOpen && (
      <div className="my-2.5">
        <div className="mt-1.25 mb-3.75 border border-white bg-[#f9fafa] p-2.5">
          {prerequisite && (
            <div className="mb-2.5 border-b border-[color-mix(in_srgb,#C53131,transparent_60%)] pb-2.5">
              {`${prerequisiteText}: ${prerequisite}`}
            </div>
          )}
          <FeatureParagraphs
            lang={lang}
            paragraphs={descriptions.paragraphs}
            keyPrefix="feat-paragraph"
          />
        </div>
      </div>
    )
  );
}
