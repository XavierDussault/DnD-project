import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { BackgroundCharacteristics } from "~dtos/constants/background/background";
import ToggableHeader from "../../ToggableHeader";
import { useState } from "react";
import CharacteristicTable from "./CharacteristicTable";
import Paragraph from "../../Paragraph";
import { Character } from "~dtos/dto/character-dto";
import ToggableBody from "../../ToggableBody";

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
            const key = `characteristicsDesctiption.${index}`;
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
          />
          <CharacteristicTable
            characteristics={characteristics?.ideals ?? []}
            title={text.characteristics.ideals}
            addText={text.add}
            randomText={text.random}
            lang={lang}
            character={character}
            sectionKey="ideals"
          />
          <CharacteristicTable
            characteristics={characteristics?.bonds ?? []}
            title={text.characteristics.bonds}
            addText={text.add}
            randomText={text.random}
            lang={lang}
            character={character}
            sectionKey="bonds"
          />
          <CharacteristicTable
            characteristics={characteristics?.flaws ?? []}
            title={text.characteristics.flaws}
            addText={text.add}
            randomText={text.random}
            lang={lang}
            character={character}
            sectionKey="flaws"
          />
      </ToggableBody>
    </div>
  );
}
export default SuggestedCharacteristics;
