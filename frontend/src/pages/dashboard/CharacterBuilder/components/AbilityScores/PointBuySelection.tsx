import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import AbilityScoreSelector from "./AbilityScoreSelector";

interface Props {
  readonly character: Character;
  readonly text: BuilderAbilityScoresText;
  readonly lang: string;
  readonly onChange: (value: UpdateChoiceRequest) => void;
}

export default function PointBuySelection({
  character,
  text,
  lang,
  onChange,
}: Props) {
  type PointCost = { baseScore: number; pointCost: number };

  const MAX_POINTS = 27;
  const scoreCost: PointCost[] = [
    { baseScore: 8, pointCost: 0 },
    { baseScore: 9, pointCost: 1 },
    { baseScore: 10, pointCost: 2 },
    { baseScore: 11, pointCost: 3 },
    { baseScore: 12, pointCost: 4 },
    { baseScore: 13, pointCost: 5 },
    { baseScore: 14, pointCost: 7 },
    { baseScore: 15, pointCost: 9 },
  ];

  const costMap = new Map(scoreCost.map((c) => [c.baseScore, c.pointCost]));

  const remainingPoints =
    MAX_POINTS -
    character.choices.abilityScores.reduce(
      (sum, { value }) => sum + (costMap.get(Number(value)) ?? 0),
      0,
    );

  function getCurrentAbilityCost(ability: Ability) {
    const currentValue = character.choices.abilityScores.find((choice) =>
      choice.id.includes(ability),
    )?.value;
    return costMap.get(Number(currentValue)) ?? 0;
  }

  function formatCostText(cost: PointCost, ability: Ability) {
    const currentCost = getCurrentAbilityCost(ability);
    const costDiff = currentCost - cost.pointCost;

    return `${cost.baseScore}${
      costDiff === 0
        ? ""
        : ` (${Intl.NumberFormat(lang, { signDisplay: "always" }).format(
            costDiff,
          )} pts)`
    }`;
  }

  const getOptions = (ability: Ability) => {
    const currentCost = getCurrentAbilityCost(ability);

    return scoreCost
      .filter(
        (cost) =>
          cost.pointCost - currentCost <= remainingPoints ||
          currentCost >= cost.pointCost,
      )
      .map((cost) => ({
        text: formatCostText(cost, ability),
        value: cost.baseScore.toString(),
      }));
  };

  return (
    <>
      <div className="mt-5 flex flex-col items-center justify-center">
        <div className="mr-1.25 font-roboto-condensed font-bold uppercase">
          {text.pointsRemaining}
        </div>
        <div className="flex items-center text-2xl leading-[1.2] ">
          <span>{remainingPoints}</span>
          <span className="mx-1 my-0 text-xl text-[#aaaaaa]">/</span>
          <span>{MAX_POINTS}</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-between">
        {Object.values(Ability).map((ability) => (
          <AbilityScoreSelector
            character={character}
            ability={ability}
            lang={lang}
            onChange={onChange}
            key={ability}
            text={text}
            options={getOptions(ability)}
            isInfinite
          />
        ))}
      </div>
    </>
  );
}
