import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { findReferenceBackground } from "~dtos/utils/backgroundUtils";
import SummarySubSection from "../summary/SummarySubSection";
import useBackgroundSlideover from "../summary/slideovers/background/useBackgroundSlideover";

interface Props {
  readonly title: string;
  readonly character: Character;
  readonly text: CharacterBackgroundText["backgroundSection"];
  readonly lang: string;
}

export default function BackgroundSection({
  title,
  character,
  text,
  lang,
}: Props) {
  const featureReferenceBackground = findReferenceBackground(
    character.background.feature,
  );
  const characteristicsReferenceBackground = findReferenceBackground(
    character.background.feature,
  );
  const description =
    lang === "en"
      ? featureReferenceBackground?.feature.descriptionEn
      : featureReferenceBackground?.feature.descriptionFr;

  const openBackgroundSlideover = useBackgroundSlideover(
    character,
    featureReferenceBackground,
    characteristicsReferenceBackground,
    text,
    lang,
  );

  return (
    <SummarySubSection sectionTitle={title}>
      <div>
        {featureReferenceBackground && openBackgroundSlideover ? (
          <div
            className="cursor-pointer"
            onClick={openBackgroundSlideover}
            role="button"
            tabIndex={0}
            onKeyDown={(e) =>
              handleKeyboardEvent(e, openBackgroundSlideover)
            }
          >
            <div className="font-roboto-condensed text-[15px] font-bold">
              {text.names[featureReferenceBackground.name]}
            </div>
            <div className="mt-1.25 text-[13px]">
              <div className="font-roboto-condensed font-bold">
                {`${text.feature}: ${
                  text.featureNames[
                    featureReferenceBackground.feature.backgroundFeatureName
                  ]
                }`}
              </div>
              <div>
                {description?.paragraphs.map((paragraph, index) => {
                  const key = `backgroundFeature-paragraph-${lang}${index}`;
                  return <Paragraph key={key} paragraph={paragraph} />;
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-tenter flex items-center justify-center text-[#75838b]">
            {text.noBackgroundFeature}
          </div>
        )}
      </div>
    </SummarySubSection>
  );
}
