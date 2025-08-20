import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import AbilityScoreSelector from "./AbilityScoreSelector";
import { Ability } from "~dtos/enums/ability";
import DiceRollSection from "./DiceRollSection/DiceRollSection";

interface Props {
  readonly lang: string;
  readonly character: Character;
  readonly onChange: (value: UpdateChoiceRequest) => void;
  readonly text: BuilderAbilityScoresText;
}

export default function RolledAbilitySelection({
  lang,
  character,
  onChange,
  text,
}: Props) {
  return (
    <>
      <div className="flex flex-wrap justify-between">
        {Object.values(Ability).map((ability) => (
          <AbilityScoreSelector
            key={ability}
            character={character}
            ability={ability}
            lang={lang}
            onChange={onChange}
            text={text}
          />
        ))}
      </div>
      <DiceRollSection
        character={character}
        lang={lang}
        text={text.rolledSection}
      />
    </>
  );
}
