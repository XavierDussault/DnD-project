import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { CharacterTraitType } from "../../utils/enum/character-trait-type";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import CharacteristicsSlideoverContent from "../summary/slideovers/background/CharacteristicsSlideoverContent";
import SummarySubSection from "../summary/SummarySubSection";
import CharacterCharacteristic, {
  CHARACTERISTIC_TYPES,
} from "./CharacterCharacteristic";
import CharacterTrait from "./CharacterTrait";

const CHARACTER_TRAITS: CharacterTraitType[] = [
  "personality",
  "ideals",
  "bonds",
  "flaws",
];

interface Props {
  readonly character: Character;
  readonly title: string;
  readonly text: CharacterBackgroundText["characteristicsSection"];
  readonly lang: string;
}

export default function CharacterCharacteristics({
  character,
  title,
  text,
  lang,
}: Props) {
  const openCharacteristicsSlideover = useSlideoverManager(
    {
      title: text.characteristicsAndDetails,
      content: (
        <CharacteristicsSlideoverContent
          character={character}
          text={text}
          lang={lang}
        />
      ),
      deps: [text],
    },
    "characteristics-slideover",
  );

  return (
    <SummarySubSection sectionTitle={title}>
      <div>
        <div
          className="mb-1.25 grid-cols-[1fr] md:grid md:cursor-pointer md:grid-cols-[25%_20%_20%_20%_15%]"
          onClick={openCharacteristicsSlideover}
          tabIndex={0}
          role="button"
          onKeyDown={(e) =>
            handleKeyboardEvent(e, openCharacteristicsSlideover)
          }
        >
          {CHARACTERISTIC_TYPES.map((characteristic) => (
            <CharacterCharacteristic
              key={characteristic}
              character={character}
              characteristic={characteristic}
              text={text}
            />
          ))}
        </div>
      </div>
      <div className="mt-2.5 border-t border-[#eaeaea] pt-2.5">
        {CHARACTER_TRAITS.map((trait) => (
          <CharacterTrait
            key={trait}
            character={character}
            trait={trait}
            placeholder={`${text.add} ${text[trait]}`}
            text={text}
            lang={lang}
          />
        ))}
      </div>
    </SummarySubSection>
  );
}
