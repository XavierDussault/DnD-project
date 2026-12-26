import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { CharacterTraitType } from "@/pages/dashboard/Characters/utils/enum/character-trait-type";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { BackgroundCharacteristics } from "~dtos/types/background.type";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import ToggableBody from "../../ToggableBody";
import ToggableHeader from "../../ToggableHeader";
import PersonalCharacteristicsSection from "./PersonalCharacteristicsSection";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly characteristics?: BackgroundCharacteristics;
  readonly lang: string;
}

export default function PersonalCharacteristics({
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
              sectionKey={key as CharacterTraitType}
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
