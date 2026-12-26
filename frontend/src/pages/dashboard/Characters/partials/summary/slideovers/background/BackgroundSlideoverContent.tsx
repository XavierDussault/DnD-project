import TraitText from "@/locales/interfaces/CharacterBuilder/Background/TraitText";
import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import CharacteristicTable from "@/pages/dashboard/CharacterBuilder/components/Background/partials/CharacteristicTable";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { CharacterTraitType } from "@/pages/dashboard/Characters/utils/enum/character-trait-type";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { Character } from "~dtos/dto/character-dto";
import { Background } from "~dtos/types/background.type";
import BackgroundChosenProficiencies from "./BackgroundChosenProficiencies";

interface Props {
  readonly character: Character;
  readonly featureReferenceBackground: Background;
  readonly characteristicsReferenceBackground?: Background;
  readonly text: CharacterBackgroundText["backgroundSection"];
  readonly lang: string;
}

export default function BackgroundSlideoverContent({
  character,
  featureReferenceBackground,
  characteristicsReferenceBackground,
  text,
  lang,
}: Props) {
  const description =
    lang === "en"
      ? featureReferenceBackground.feature.descriptionEn
      : featureReferenceBackground.feature.descriptionFr;

  const featureTitle = `${text.feature}:
            ${
              text.featureNames[
                featureReferenceBackground.feature.backgroundFeatureName
              ]
            }`;
  return (
    <>
      <BackgroundChosenProficiencies
        character={character}
        background={featureReferenceBackground}
        text={text}
      />
      <h2>{featureTitle}</h2>
      <div>
        {description?.paragraphs.map((paragraph, index) => {
          const key = `backgroundFeature-slideover-paragraph-${lang}${index}`;
          return <Paragraph key={key} paragraph={paragraph} />;
        })}
      </div>
      {featureReferenceBackground.name ===
        characteristicsReferenceBackground?.name && (
        <div>
          <div className="my-4 h-px bg-[#eaeaea]"></div>
          <h5>{text.suggestedCharacteristics}</h5>
          {Object.keys(text.traits).map((trait) => (
            <CharacteristicTable
              key={trait}
              title={text.traits[trait as keyof TraitText]}
              character={character}
              characteristics={
                characteristicsReferenceBackground?.characteristics[
                  trait as keyof TraitText
                ]
              }
              sectionKey={trait as CharacterTraitType}
              addText={text.addAction}
              randomText={text.random}
              lang={lang}
              toastText={text.characteristicsUpdated}
              mode={DisplayMode.COMPACT}
            />
          ))}
        </div>
      )}
    </>
  );
}
