import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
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
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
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
