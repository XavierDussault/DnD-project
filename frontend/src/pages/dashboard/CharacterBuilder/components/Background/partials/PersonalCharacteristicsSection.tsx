import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import CharacteristicsModal from "./CharacteristicsModal";
import { Character } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import BackgroundModalSectionPreview from "./BackgroundModalSectionPreview";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly sectionKey: "personality" | "ideals" | "bonds" | "flaws";
  readonly character: Character;
  readonly characteristic?: ShortDescription[];
  readonly lang: string;
}

function PersonalCharacteristicsSection({
  text,
  sectionKey,
  character,
  characteristic = [],
  lang,
}: Props) {
  const [showCharacteristicModal, setShowCharacteristicModal] = useState(false);

  return (
    <BackgroundModalSectionPreview
      text={text}
      section={text.characteristics[sectionKey]}
      setShowCharacteristicModal={setShowCharacteristicModal}
      contentPreview={character.characteristics[sectionKey]}
    >
      <CharacteristicsModal
        title={`${
          character.characteristics[sectionKey] ? text.edit : text.add
        } ${text.characteristics[sectionKey]}`}
        sectionKey={sectionKey}
        text={text}
        character={character}
        characteristics={characteristic}
        lang={lang}
        showCharacteristicsModal={showCharacteristicModal}
        setShowCharacteristicsModal={setShowCharacteristicModal}
      />
    </BackgroundModalSectionPreview>
  );
}
export default PersonalCharacteristicsSection;
