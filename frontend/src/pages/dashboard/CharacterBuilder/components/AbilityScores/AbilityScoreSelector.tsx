import { InputField } from "@/components/Base/Form/InputField";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import useCharacterAbility from "@/pages/dashboard/Characters/hooks/useCharacterAbility";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { getTotalAbilityScore } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { Option } from "~dtos/types/options.type";
import OptionSelect from "../OptionSelect";

interface Props {
  readonly ability: Ability;
  readonly lang: string;
  readonly character: Character;
  readonly onChange: (value: UpdateChoiceRequest) => void;
  readonly text: BuilderAbilityScoresText;
  readonly options?: Option[];
  readonly isInfinite?: boolean;
}

export default function AbilityScoreSelector({
  ability,
  lang,
  character,
  onChange,
  text,
  options = [],
  isInfinite = false,
}: Props) {
  const { updateAbilityScore } = useCharacterAbility(character?.id);

  const { equippedItems } = useCharacterEquippedItems(character);

  const totalScore = getTotalAbilityScore(
    ability,
    equippedItems,
    character?.abilityScores,
  );
  return (
    <div className="px-1.25 mt-2.5 w-1/3 py-0 md:w-1/6">
      <div className="m-0">
        <span className="text-center uppercase">
          {options.length ? (
            <OptionSelect
              id={`abilityScores.${ability}.baseScore`}
              lang={lang}
              text={text.form}
              label={text.abilities[ability]}
              character={character}
              onSelectionChange={onChange}
              optionGroup={{
                isInfinite,
                options,
                section: "abilityScores",
                type: "baseScore",
                upgrades: { times: 1 },
              }}
              compactDisplay
            />
          ) : (
            <InputField
              name={`abilityScores.${ability}.baseScore`}
              label={text.abilities[ability]}
              type="number"
              min={3}
              max={18}
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const numericValue = value
                  ? Number.parseInt(value, 10)
                  : undefined;
                if (
                  character.abilityScores[ability].baseScore !==
                  (numericValue ?? null)
                ) {
                  updateAbilityScore({
                    ...character?.abilityScores[ability],
                    ability,
                    baseScore: numericValue,
                  });
                }
              }}
            />
          )}
        </span>

        <div className="my-2.5 text-center font-bold leading-normal">
          Total: {totalScore > 0 ? totalScore : "--"}
        </div>
      </div>
    </div>
  );
}
