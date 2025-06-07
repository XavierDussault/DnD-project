import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { BackgroundCharacteristics } from "~dtos/constants/background/background";
import ToggableHeader from "../ToggableHeader";
import { useState } from "react";
import CharacteristicTable from "./CharacteristicTable";
import Paragraph from "../../../Paragraph";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly characteristics?: BackgroundCharacteristics;
  readonly lang: string;
}

function SuggestedCharacteristics({
  text,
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
      {isOpen && (
        <div className="relative px-4 pb-8 pt-5">
          {description?.paragraphs.map((paragraph, index) => {
            const key = `characteristicsDesctiption.${index}`;
            return <Paragraph key={key} paragraph={paragraph}></Paragraph>;
          })}

          <CharacteristicTable
            characteristics={characteristics?.personalityTraits ?? []}
            title={text.characteristics.personality}
            addText={text.add}
            randomText={text.random}
            lang={lang}
          />
          <CharacteristicTable
            characteristics={characteristics?.ideals ?? []}
            title={text.characteristics.ideals}
            addText={text.add}
            randomText={text.random}
            lang={lang}
          />
          <CharacteristicTable
            characteristics={characteristics?.bonds ?? []}
            title={text.characteristics.bonds}
            addText={text.add}
            randomText={text.random}
            lang={lang}
          />
          <CharacteristicTable
            characteristics={characteristics?.flaws ?? []}
            title={text.characteristics.flaws}
            addText={text.add}
            randomText={text.random}
            lang={lang}
          />
        </div>
      )}
    </div>
  );
}
export default SuggestedCharacteristics;
