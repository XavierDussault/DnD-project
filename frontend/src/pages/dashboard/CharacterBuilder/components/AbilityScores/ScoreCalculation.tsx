import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { Character } from "~dtos/dto/character-dto";
import AbilityScoreSummary from "./AbilityScoreSummary";
import { Ability } from "~dtos/enums/ability";
import Bull from "@/assets/icons/Bull.svg";
import Lynx from "@/assets/icons/Lynx.svg";
import Bear from "@/assets/icons/Bear.svg";
import Fox from "@/assets/icons/Fox.svg";
import Owl from "@/assets/icons/Owl.svg";
import Eagle from "@/assets/icons/Eagle.svg";

interface Props {
  readonly character: Character;
  readonly text: BuilderAbilityScoresText;
}

export default function ScoreCalculation({ character, text }: Props) {
  const abilityIcons: Record<Ability, string> = {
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
      <p className="m-0 mb-[15px]">{text.calculationParagraph}</p>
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
