import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import ToggableHeader from "./ToggableHeader";
import Paragraph from "../../Paragraph";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { BackgroundFeature as Feature } from "~dtos/constants/background/background";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly feature?: Feature;
  readonly lang: string;
}

function BackgroundFeature({ text, feature = undefined, lang }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  let description: ExplanationSectionText = {
    paragraphs: [],
  };
  if (feature) {
    description = lang === "en" ? feature.descriptionEn : feature.descriptionFr;
  }

  return (
    <div>
      <ToggableHeader
        title={
          feature ? text.backgroundFeature[feature.backgroundFeatureName] : ""
        }
        subtitles={[text.feature]}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
      />
      {isOpen && (
        <div className="pt-5 px-4 pb-8 relative">
          {description?.paragraphs.map((paragraph, index) => {
            const key = `spell-paragraph-${lang}${index}`;
            return <Paragraph key={key} paragraph={paragraph} />;
          })}
        </div>
      )}
    </div>
  );
}
export default BackgroundFeature;
