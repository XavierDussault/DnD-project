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
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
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
