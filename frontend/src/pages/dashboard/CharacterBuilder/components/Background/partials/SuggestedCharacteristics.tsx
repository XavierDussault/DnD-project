import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { useState } from "react";
import { BackgroundCharacteristics } from "~dtos/constants/background/background";
import { Character } from "~dtos/dto/character-dto";
import Paragraph from "../../Paragraph";
import ToggableBody from "../../ToggableBody";
import ToggableHeader from "../../ToggableHeader";
import CharacteristicTable from "./CharacteristicTable";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly characteristics?: BackgroundCharacteristics;
  readonly lang: string;
}

function SuggestedCharacteristics({
  text,
  character,
  characteristics = undefined,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const description =
    lang === "en"
      ? characteristics?.descriptionEn
      : characteristics?.descriptionFr;

  return (
    <div>
      <ToggableHeader
        title={text.suggestedCharacteristics}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
      />
      <ToggableBody isOpen={isOpen}>
        {description?.paragraphs.map((paragraph, index) => {
          const key = `characteristicsDescription.${index}`;
          return <Paragraph key={key} paragraph={paragraph}></Paragraph>;
        })}

        <CharacteristicTable
          characteristics={characteristics?.personality ?? []}
          title={text.characteristics.personality}
          addText={text.add}
          randomText={text.random}
          lang={lang}
          character={character}
          sectionKey="personality"
          toastText={text.characteristicsUpdated}
        />
        <CharacteristicTable
          characteristics={characteristics?.ideals ?? []}
          title={text.characteristics.ideals}
          addText={text.add}
          randomText={text.random}
          lang={lang}
          character={character}
          sectionKey="ideals"
          toastText={text.characteristicsUpdated}
        />
        <CharacteristicTable
          characteristics={characteristics?.bonds ?? []}
          title={text.characteristics.bonds}
          addText={text.add}
          randomText={text.random}
          lang={lang}
          character={character}
          sectionKey="bonds"
          toastText={text.characteristicsUpdated}
        />
        <CharacteristicTable
          characteristics={characteristics?.flaws ?? []}
          title={text.characteristics.flaws}
          addText={text.add}
          randomText={text.random}
          lang={lang}
          character={character}
          sectionKey="flaws"
          toastText={text.characteristicsUpdated}
        />
      </ToggableBody>
    </div>
  );
}
export default SuggestedCharacteristics;
