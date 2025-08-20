import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import AbilityScoreSelector from "./AbilityScoreSelector";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";

interface Props {
  readonly character: Character;
  readonly lang: string;
  readonly text: BuilderAbilityScoresText;
  readonly onChange: (value: UpdateChoiceRequest) => void;
}

export default function StandardArrayAbilitySelection({
  character,
  lang,
  text,
  onChange,
}: Props) {
  const options = [8, 10, 12, 13, 14, 15].map((value) => ({
    text: value.toString(),
    value: value.toString(),
  }));

  return (
    <div className="flex flex-wrap justify-between">
      {Object.values(Ability).map((ability) => (
        <AbilityScoreSelector
          key={ability}
          ability={ability}
          lang={lang}
          text={text}
          character={character}
          options={options}
          onChange={onChange}
        />
      ))}
    </div>
  );
}
