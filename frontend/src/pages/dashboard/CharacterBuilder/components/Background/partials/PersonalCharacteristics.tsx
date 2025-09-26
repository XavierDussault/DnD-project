import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { BackgroundCharacteristics } from "~dtos/constants/background/background";
import ToggableHeader from "../../ToggableHeader";
import { Character } from "~dtos/dto/character-dto";
import PersonalCharacteristicsSection from "./PersonalCharacteristicsSection";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import ToggableBody from "../../ToggableBody";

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
      <ToggableBody isOpen={isOpen}>
        {["personality", "ideals", "bonds", "flaws"]
          .map((key) => (
            <PersonalCharacteristicsSection
              text={text}
              key={key}
              sectionKey={key as "personality" | "ideals" | "bonds" | "flaws"}
              characteristic={
                (characteristics
                  ? characteristics[key as keyof BackgroundCharacteristics]
                  : []) as ShortDescription[]
              }
              character={character}
              lang={lang}
            />
          ))
          .filter(Boolean)}
      </ToggableBody>
    </div>
  );
}
export default PersonalCharacteristics;
