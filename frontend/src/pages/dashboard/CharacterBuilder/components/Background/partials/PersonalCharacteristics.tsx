import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { BackgroundCharacteristics } from "~dtos/constants/background/background";
import ToggableHeader from "./ToggableHeader";
import { Character } from "~dtos/dto/character-dto";
import PersonalCharacteristicsSection from "./PersonalCharacteristicsSection";
import { ShortDescription } from "~dtos/utils/DescriptionText";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly characteristics?: BackgroundCharacteristics;
  readonly lang: string;
}

function PersonalCharacteristics({
  text,
  character,
  characteristics = undefined,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <ToggableHeader
        title={text.personnalCharacteristics}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
        subtitles={[
          text.characteristics.personality,
          text.characteristics.ideals,
          text.characteristics.bonds,
          text.characteristics.flaws,
        ]}
      />
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
          {Object.entries(
            characteristics ?? {
              personality: [] as ShortDescription[],
              ideals: [] as ShortDescription[],
              bonds: [] as ShortDescription[],
              flaws: [] as ShortDescription[],
            },
          ).map(([key, value]) =>
            ["personality", "ideals", "bonds", "flaws"].includes(key) ? (
              <PersonalCharacteristicsSection
                text={text}
                key={key}
                sectionKey={key as "personality" | "ideals" | "bonds" | "flaws"}
                characteristic={value as ShortDescription[]}
                character={character}
                lang={lang}
              />
            ) : null,
          )}
        </div>
      )}
    </div>
  );
}
export default PersonalCharacteristics;
