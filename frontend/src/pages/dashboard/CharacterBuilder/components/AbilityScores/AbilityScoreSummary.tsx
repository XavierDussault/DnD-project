import FormInput from "@/components/Base/Form/FormInput";
import AbilityText from "@/locales/interfaces/Character/AbilityText";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import useCharacterAbility from "@/pages/dashboard/Characters/hooks/useCharacterAbility";
import useCharacterAbilityScore from "@/pages/dashboard/Characters/hooks/useCharacterAbilityScore";
import { ComponentType, SVGProps } from "react";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { displayModifier } from "~dtos/utils/commonUtils";
import AbilityBonusSection from "./AbilityBonusSection";
import { AbilityIncreaseRows } from "./AbilityIncreaseRows";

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

  const { i18n } = useTranslation();
  const lang = i18n.language;

  const { updateAbilityScore } = useCharacterAbility(character?.id);

  const {
    totalScore,
    modifier,
    setScore,
    stackingBonus,
    setItems,
    stackingItems,
    classIncreases,
    speciesIncreases,
  } = useCharacterAbilityScore(character, ability);

  const modifierSign = displayModifier(modifier, false);
  const modifierValue = Math.abs(modifier);
  console.log({ ability, modifierSign, modifierValue });

  const increaseRows = [
    ...classIncreases.map((inc) => ({
      score: inc.score,
      label: text.classesNames[inc.source],
    })),
    ...speciesIncreases.map((inc) => ({
      score: inc.score,
      label: text.speciesNames[inc.source],
    })),
  ];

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
                {displayModifier(character.abilityScores[ability].bonus)}
              </span>
              <span>{Math.abs(character.abilityScores[ability].bonus)}</span>
            </span>
          </div>
        </div>
        <div className="table-row-group border-b border-[#edeae8]">
          <AbilityIncreaseRows increases={increaseRows} ability={ability} />
        </div>
        <AbilityBonusSection
          label={text.setScore}
          total={setScore}
          items={setItems}
          getScore={(item) => item.setScore?.score ?? 0}
          lang={lang}
          text={text}
        />
        <AbilityBonusSection
          label={text.stackingBonus}
          total={stackingBonus}
          showPlus
          items={stackingItems}
          getScore={(item) => item.stackingBonus?.score ?? 0}
          lang={lang}
          text={text}
        />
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
