import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { CharacterTraitType } from "@/pages/dashboard/Characters/utils/enum/character-trait-type";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import ModalSectionPreview from "../../ModalSectionPreview";
import CharacteristicsModal from "./CharacteristicsModal";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly sectionKey: CharacterTraitType;
  readonly character: Character;
  readonly characteristic?: ShortDescription[];
  readonly lang: string;
}

export default function PersonalCharacteristicsSection({
  text,
  sectionKey,
  character,
  characteristic = [],
  lang,
}: Props) {
  const [showCharacteristicModal, setShowCharacteristicModal] = useState(false);

  return (
    <ModalSectionPreview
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
    </ModalSectionPreview>
  );
}
