import FormInput from "@/components/Base/Form/FormInput";
import AbilityText from "@/locales/interfaces/Character/AbilityText";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import useCharacterAbility from "@/pages/dashboard/Characters/hooks/useCharacterAbility";
import {
  getAbilityScoreModifier,
  getTotalAbilityScore,
} from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";

interface Props {
  readonly ability: Ability;
  readonly character: Character;
  readonly icon: string;
  readonly text: BuilderAbilityScoresText["summary"];
  readonly abilities: AbilityText;
}

export default function AbilityScoreSummary({
  ability,
  character,
  icon,
  text,
  abilities,
}: Props) {
  // TODO extract ± signs from modifier numbers
  // TODO set score and stacking bonus from magic items
  // TODO translate

  const { updateAbilityScore } = useCharacterAbility(character?.id);

  const totalScore = getTotalAbilityScore(ability, character.abilityScores);

  const modifier = getAbilityScoreModifier(ability, character.abilityScores);
  const modifierSign = modifier >= 0 ? "+" : "-";
  const modifierValue = Math.abs(modifier);

  return (
    <div>
      <div className="flex items-center bg-[#242528] p-2.5">
        <img src={icon} alt="" className="mr-[5px] size-[18px]" />
        <div className="font-roboto-condensed font-bold uppercase leading-[1.1] text-white">
          {abilities[ability]}
        </div>
      </div>
      <div className="table w-full border-collapse border border-[#edeae8]">
        <div className="table-row bg-[#a1c3ec] font-medium">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            {text.totalScore}
          </div>
          <div className="table-cell w-[4.375rem] border-b border-l-2 bg-[#fefefe] p-[5px] text-center">
            {totalScore > 0 ? totalScore : "--"}
          </div>
        </div>
        <div className="table-row bg-[#a1c3ec] font-medium">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            {text.modifier}
          </div>
          <div className="table-cell w-[4.375rem] border-b border-l-2 bg-[#fefefe] p-[5px] text-center">
            {totalScore > 0 ? (
              <span className="inline-flex items-center align-top text-[#12181c]">
                <span
                  className="mr-px text-xs text-[#75838b]"
                  aria-label="minus"
                >
                  {modifierSign}
                </span>
                <span>{modifierValue}</span>
              </span>
            ) : (
              "--"
            )}
          </div>
        </div>
        <div className="table-row font-medium">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            {text.baseScore}
          </div>
          <div className="table-cell w-[4.375rem] border-b border-l-2 bg-[#fefefe] p-[5px] text-center">
            {character.abilityScores[ability].baseScore ?? "--"}
          </div>
        </div>
        <div className="table-row font-medium">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            <div>{text.bonus}</div>
          </div>
          <div className="table-cell w-[4.375rem] border-b border-l-2 bg-[#fefefe] p-[5px] text-center">
            <span className="inline-flex items-center align-top text-[#12181c]">
              <span className="text-[#75838b]" aria-label="plus">
                +
              </span>
              <span>{character.abilityScores[ability].bonus}</span>
            </span>
          </div>
        </div>
        <div className="table-row-group border-b border-[#edeae8]" />
        <div className="table-row font-medium">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            <div>{text.setScrore}</div>
          </div>
          <div className="table-cell w-[4.375rem] border-b border-l-2 bg-[#fefefe] p-[5px] text-center">
            0
          </div>
        </div>
        <div className="table-row-group border-b border-[#edeae8]" />
        <div className="table-row font-medium">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            <div>{text.stackingBonus}</div>
          </div>
          <div className="table-cell w-[4.375rem] border-b border-l-2 bg-[#fefefe] p-[5px] text-center">
            <span className="inline-flex items-center align-top text-[#12181c]">
              <span className="text-[#75838b]" aria-label="plus">
                +
              </span>
              <span>0</span>
            </span>
          </div>
        </div>
        <div className="table-row-group border-b border-[#edeae8]" />
      </div>
      <div className="my-[5px] table w-full">
        <div className="table-row">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            {text.otherModifier}
          </div>
          <div className="table-cell w-[4.375rem] border bg-[#fefefe] p-[5px] text-center">
            <FormInput
              name={`abilityScores.${ability}.scoreModifier`}
              type="number"
              min={-10}
              max={10}
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const numericValue = value ? parseInt(value, 10) : undefined;
                if (
                  character.abilityScores[ability].scoreModifier !==
                  (numericValue ?? null)
                ) {
                  updateAbilityScore({
                    ...character.abilityScores[ability],
                    ability,
                    scoreModifier: numericValue,
                  });
                }
              }}
            />
          </div>
        </div>
        <div className="table-row">
          <div className="table-cell border border-[#edeae8] px-2.5 py-[5px] align-middle leading-none">
            {text.overrideScore}
          </div>
          <div className="table-cell w-[4.375rem] border bg-[#fefefe] p-[5px] text-center">
            <FormInput
              name={`abilityScores.${ability}.overrideScore`}
              type="number"
              min={1}
              max={30}
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const numericValue = value ? parseInt(value, 10) : undefined;
                if (
                  character.abilityScores[ability].overrideScore !==
                  (numericValue ?? null)
                ) {
                  updateAbilityScore({
                    ...character.abilityScores[ability],
                    ability,
                    overrideScore: numericValue,
                  });
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
