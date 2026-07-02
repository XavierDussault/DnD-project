import FormsText from "@/locales/interfaces/FormsText";
import { Character } from "~dtos/dto/character-dto";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { translateOptionText } from "../../builder.utils";
import OptionSelect from "../OptionSelect";

interface Props {
  readonly character: Character;
  readonly text: FormsText;
  readonly lang: string;
  readonly onChange: (value: UpdateChoiceRequest) => void;
}

export default function AbilityGenerationSelector({
  character,
  text,
  lang,
  onChange,
}: Props) {
  return (
    <div className="mb-4">
      <OptionSelect
        id={"abilityGenerationMethod"}
        character={character}
        onSelectionChange={onChange}
        lang={lang}
        text={text}
        optionGroup={{
          isInfinite: false,
          section: "abilityScores",
          type: "generationMethod",
          options: Object.values(AbilityGenerationMethod).map((method) => ({
            text: translateOptionText(
              "generationMethod",
              method,
              "abilityScores",
            ),
            value: method,
          })),
          upgrades: { times: 1 },
        }}
      />
    </div>
  );
}
