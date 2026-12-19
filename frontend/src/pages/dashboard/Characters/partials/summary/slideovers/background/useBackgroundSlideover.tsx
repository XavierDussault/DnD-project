import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Background } from "~dtos/types/background.type";
import { useSlideoverManager } from "../../../slideover/useSlideoverManager";
import BackgroundSlideoverContent from "./BackgroundSlideoverContent";

export default function useBackgroundSlideover(
  character: Character,
  featureReferenceBackground: Background | undefined,
  characteristicsReferenceBackground: Background | undefined,
  text: CharacterBackgroundText["backgroundSection"],
  lang: string,
) {
  const slideoverContent = useMemo(
    () =>
      featureReferenceBackground ? (
        <BackgroundSlideoverContent
          character={character}
          featureReferenceBackground={featureReferenceBackground}
          characteristicsReferenceBackground={
            characteristicsReferenceBackground
          }
          text={text}
          lang={lang}
        />
      ) : null,
    [
      character,
      characteristicsReferenceBackground,
      featureReferenceBackground,
      lang,
      text,
    ],
  );

  const openSlideover = useSlideoverManager(
    {
      title: "",
      content: slideoverContent,
      deps: [slideoverContent],
    },
    "background",
  );

  return featureReferenceBackground ? openSlideover : undefined;
}
