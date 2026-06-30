import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import clsx from "clsx";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import CharacterSavingThrow from "./CharacterSavingThrow";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["savingThrows"];
  readonly className?: string;
}

export default function SavingThrowsGrid({
  character,
  characterSheet,
  text,
  className,
}: Props) {
  const savingThrowOrderByIndex = [1, 3, 5, 2, 4, 6] as const;

  return (
    <div
      className={clsx(
        "max-w-61.25 mx-auto my-0 flex flex-wrap justify-around md:m-0 md:max-w-none",
        className,
      )}
    >
      {Object.entries(Ability).map(([key, value], index) => (
        <CharacterSavingThrow
          key={key}
          order={savingThrowOrderByIndex[index] ?? index + 1}
          ability={value}
          character={character}
          characterSheet={characterSheet}
          text={text}
        />
      ))}
    </div>
  );
}
