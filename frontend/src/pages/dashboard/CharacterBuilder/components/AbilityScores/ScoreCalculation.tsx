import Bear from "@/assets/icons/Bear.svg?react";
import Bull from "@/assets/icons/Bull.svg?react";
import Eagle from "@/assets/icons/Eagle.svg?react";
import Fox from "@/assets/icons/Fox.svg?react";
import Lynx from "@/assets/icons/Lynx.svg?react";
import Owl from "@/assets/icons/Owl.svg?react";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { ComponentType, SVGProps } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import AbilityScoreSummary from "./AbilityScoreSummary";

interface Props {
  readonly character: Character;
  readonly text: BuilderAbilityScoresText;
}

export default function ScoreCalculation({ character, text }: Props) {
  const abilityIcons: Record<
    Ability,
    ComponentType<SVGProps<SVGSVGElement>>
  > = {
    [Ability.STRENGTH]: Bull,
    [Ability.DEXTERITY]: Lynx,
    [Ability.CONSTITUTION]: Bear,
    [Ability.INTELLIGENCE]: Fox,
    [Ability.WISDOM]: Owl,
    [Ability.CHARISMA]: Eagle,
  };

  return (
    <>
      <div className="my-2.5 text-center text-2xl md:text-left">
        {text.subtitle}
      </div>
      <p className="mb-3.75 m-0">{text.calculationParagraph}</p>
      <div className="flex flex-col gap-2 md:grid md:grid-cols-[1fr_1fr_1fr] md:gap-3">
        {Object.values(Ability).map((ability) => (
          <AbilityScoreSummary
            key={ability}
            ability={ability}
            character={character}
            icon={abilityIcons[ability]}
            text={text.summary}
            abilities={text.abilities}
          />
        ))}
      </div>
    </>
  );
}
