import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import CharacteristicsModal from "./CharacteristicsModal";
import { Character } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import { Trans } from "react-i18next";
import parse from "html-react-parser";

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
    <div className="my-4 rounded-[.1875rem] bg-white p-3 shadow-[rgba(0,0,0,0.2)_0px_0px_5px_0px]">
      <header className="flex items-center justify-between">
        <h3 className="m-0 font-roboto-condensed text-sm font-bold uppercase">
          {text.characteristics[sectionKey]}
        </h3>
        <button
          type="button"
          className="inline-block min-h-[22px] min-w-[43px] rounded-[3px] border border-transparent bg-[#96bf6b] p-[5px] text-[8px] font-normal uppercase text-white transition-all duration-[50ms]  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] "
          onClick={() => setShowCharacteristicModal(true)}
        >
          {character.characteristics[sectionKey] ? text.edit : text.add}
        </button>
      </header>
      {character.characteristics[sectionKey] && (
        <div className="whitespace-pre-wrap pt-2.5">
          <Trans>
            <p className="mx-0 mb-3.5 list-disc font-roboto font-normal whitespace-pre-wrap">
              {parse(character.characteristics[sectionKey])}
            </p>
          </Trans>
        </div>
      )}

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
    </div>
  );
}
export default PersonalCharacteristicsSection;
