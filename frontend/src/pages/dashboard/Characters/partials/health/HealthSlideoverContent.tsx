import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import CurrentHitPointsManagement from "./CurrentHitPointsManagement";
import DeathSavesSection from "./DeathSavesSection";
import DeathSavingThrowRules from "./DeathSavingThrowRules";
import HitPointsModifiersManagement from "./HitPointsModifiersManagement";
import RestoreLifeSection from "./RestoreLifeSection";
import UpdateHitPointsManagement from "./UpdateHitPointsManagement";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly totalHP: number;
  readonly maxHP: number;
  readonly text: CharacterSheetText["hitPoints"];
}

export default function HealthSlideoverContent({
  character,
  characterSheet,
  totalHP,
  maxHP,
  text,
}: Props) {
  return (
    <div className="flex flex-col gap-5">
      {characterSheet.hitPoints.currentHP <= 0 && (
        <DeathSavesSection characterSheet={characterSheet} text={text} />
      )}
      {characterSheet.hitPoints.deathSaves.failure === 3 && (
        <RestoreLifeSection
          characterSheet={characterSheet}
          totalHp={totalHP}
          text={text}
        />
      )}
      <CurrentHitPointsManagement
        character={character}
        characterSheet={characterSheet}
        totalHP={totalHP}
        maxHP={maxHP}
        text={text}
      />
      <UpdateHitPointsManagement
        characterSheet={characterSheet}
        totalHP={totalHP}
        text={text}
      />
      <CharacterFormProvider character={character}>
        <HitPointsModifiersManagement character={character} text={text} />
      </CharacterFormProvider>
      {characterSheet.hitPoints.currentHP <= 0 && (
        <DeathSavingThrowRules text={text} />
      )}
    </div>
  );
}
