import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { useState } from "react";
import { BackgroundFeature as Feature } from "~dtos/constants/background/background";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import Paragraph from "../../Paragraph";
import ToggableBody from "../../ToggableBody";
import ToggableHeader from "../../ToggableHeader";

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
      <ToggableBody isOpen={isOpen}>
        {description?.paragraphs.map((paragraph, index) => {
          const key = `backgroundFeature-paragraph-${lang}${index}`;
          return <Paragraph key={key} paragraph={paragraph} />;
        })}
      </ToggableBody>
    </div>
  );
}
export default BackgroundFeature;
