import HealthFrame from "@/assets/frame/HealthFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import useCharacterHealth from "../../hooks/useCharacterHealth";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import DeathIndicator from "./DeathIndicator";
import HealthIndicator from "./HealthIndicator";
import HealthSlideoverContent from "./HealthSlideoverContent";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["hitPoints"];
}

export default function CharacterHealth({
  character,
  characterSheet,
  equippedItems,
  text,
}: Props) {
  const { isMediumSize } = useScreenSize();

  const { totalHitPoints, maxHitPoints } = useCharacterHealth(character);

  const openHealthDetails = useSlideoverManager(
    {
      title: text.hitPointsManagement,
      content: (
        <HealthSlideoverContent
          character={character}
          totalHP={totalHitPoints}
          maxHP={maxHitPoints}
          characterSheet={characterSheet}
          text={text}
        />
      ),
      deps: [character, characterSheet, totalHitPoints, maxHitPoints],
    },
    "health",
  );

  return isMediumSize ? (
    <div
      className="rounded-xs relative border border-theme-1 p-0.5 text-center"
      onClick={openHealthDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openHealthDetails)}
    >
      {characterSheet.hitPoints.currentHP <= 0 ? (
        <DeathIndicator characterSheet={characterSheet} text={text} />
      ) : (
        <HealthIndicator
          characterSheet={characterSheet}
          totalHP={totalHitPoints}
          text={text}
        />
      )}
    </div>
  ) : (
    <section
      onClick={openHealthDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openHealthDetails)}
    >
      <div className="h-22.25 w-79.25 relative cursor-pointer text-center">
        <div className="absolute inset-0 overflow-hidden">
          <HealthFrame />
        </div>
        {characterSheet.hitPoints.currentHP <= 0 ? (
          <DeathIndicator characterSheet={characterSheet} text={text} />
        ) : (
          <HealthIndicator
            characterSheet={characterSheet}
            totalHP={totalHitPoints}
            text={text}
          />
        )}
      </div>
    </section>
  );
}
