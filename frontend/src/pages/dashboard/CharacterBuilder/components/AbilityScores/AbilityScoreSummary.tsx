import FormInput from "@/components/Base/Form/FormInput";
import AbilityText from "@/locales/interfaces/Character/AbilityText";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import useCharacterAbility from "@/pages/dashboard/Characters/hooks/useCharacterAbility";
import { ComponentType, SVGProps } from "react";
import {
  getAbilityScoreModifier,
  getTotalAbilityScore,
} from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";

interface Props {
  readonly ability: Ability;
  readonly character: Character;
  readonly icon: ComponentType<SVGProps<SVGSVGElement>>;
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
  const Icon = icon;

  // TODO set score and stacking bonus from magic items

  const { updateAbilityScore } = useCharacterAbility(character?.id);

  const totalScore = getTotalAbilityScore(ability, character.abilityScores);

  const modifier = getAbilityScoreModifier(ability, character.abilityScores);
  const modifierSign = modifier >= 0 ? "+" : "-";
  const modifierValue = Math.abs(modifier);

  return (
    <div>
      <div className="flex items-center bg-[#242528] p-2.5">
        <Icon className="mr-1.25 size-4.5" aria-hidden="true" />
        <div className="font-roboto-condensed font-bold uppercase leading-[1.1] text-white">
          {abilities[ability]}
        </div>
      </div>
      <div className="table w-full border-collapse border border-[#edeae8]">
        <div className="table-row bg-[#a1c3ec] font-medium">
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            {text.totalScore}
          </div>
          <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
            {totalScore > 0 ? totalScore : "--"}
          </div>
        </div>
        <div className="table-row bg-[#a1c3ec] font-medium">
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            {text.modifier}
          </div>
          <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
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
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            {text.baseScore}
          </div>
          <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
            {character.abilityScores[ability].baseScore ?? "--"}
          </div>
        </div>
        <div className="table-row font-medium">
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            <div>{text.bonus}</div>
          </div>
          <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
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
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            <div>{text.setScrore}</div>
          </div>
          <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
            0
          </div>
        </div>
        <div className="table-row-group border-b border-[#edeae8]" />
        <div className="table-row font-medium">
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            <div>{text.stackingBonus}</div>
          </div>
          <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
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
      <div className="my-1.25 table w-full">
        <div className="table-row">
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            {text.otherModifier}
          </div>
          <div className="w-17.5 p-1.25 table-cell border bg-[#fefefe] text-center">
            <FormInput
              name={`abilityScores.${ability}.scoreModifier`}
              type="number"
              min={-10}
              max={10}
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const parsedValue = value
                  ? Number.parseInt(value, 10)
                  : undefined;
                const numericValue = Number.isNaN(parsedValue)
                  ? undefined
                  : parsedValue;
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
          <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
            {text.overrideScore}
          </div>
          <div className="w-17.5 p-1.25 table-cell border bg-[#fefefe] text-center">
            <FormInput
              name={`abilityScores.${ability}.overrideScore`}
              type="number"
              min={1}
              max={30}
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const parsedValue = value
                  ? Number.parseInt(value, 10)
                  : undefined;
                const numericValue = Number.isNaN(parsedValue)
                  ? undefined
                  : parsedValue;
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
