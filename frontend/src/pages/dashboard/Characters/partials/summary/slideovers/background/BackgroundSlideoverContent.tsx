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
      {featureReferenceBackground.name ===
      characteristicsReferenceBackground?.name ? (
        <div>
          <div>
            {description?.paragraphs.map((paragraph, index) => {
              const key = `backgroundDescription-slideover-paragraph-${lang}${index}`;
              return <Paragraph key={key} paragraph={paragraph} />;
            })}
          </div>
          <div className="my-4 h-px bg-[#eaeaea]"></div>
          <blockquote>
            <p className="uppercase">
              <strong>{featureTitle}</strong>
            </p>
            <p>
              Since you come from the ranks of the common folk, you fit in among
              them with ease. You can find a place to hide, rest, or recuperate
              among other commoners, unless you have shown yourself to be a
              danger to them. They will shield you from the law or anyone else
              searching for you, though they will not risk their lives for you.
            </p>
          </blockquote>
          <div className="my-4 h-px bg-[#eaeaea]"></div>

          <h5>Suggested Characteristics</h5>
          <p>
            A folk hero is one of the common people, for better or for worse.
            Most folk heroes look on their humble origins as a virtue, not a
            shortcoming, and their home communities remain very important to
            them.
          </p>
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
      ) : (
        <div>
          <h2>{featureTitle}</h2>
          <div>
            {description?.paragraphs.map((paragraph, index) => {
              const key = `backgroundFeature-slideover-paragraph-${lang}${index}`;
              return <Paragraph key={key} paragraph={paragraph} />;
            })}
          </div>
        </div>
      )}
    </>
  );
}
