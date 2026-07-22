import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import DeathSaveIndicators from "./DeathSaveIndicators";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["hitPoints"];
}

const MIN_DEATH_SAVES = 0;
const MAX_DEATH_SAVES = 3;

export default function DeathSavesSection({ characterSheet, text }: Props) {
  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const handleIndicatorClick = (
    field: "success" | "failure",
    isActive: boolean,
  ) => {
    const currentCount = characterSheet.hitPoints.deathSaves[field];
    const newCount = isActive ? currentCount - 1 : currentCount + 1;

    updateSheet({
      hitPoints: {
        deathSaves: {
          ...characterSheet.hitPoints.deathSaves,
          [field]: Math.min(
            Math.max(newCount, MIN_DEATH_SAVES),
            MAX_DEATH_SAVES,
          ),
        },
      },
    });
  };

  return (
    <div className="mt-2.5 flex flex-col border-b border-theme-1/60 pb-5">
      <div className="flex flex-row items-center justify-between">
        <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
          {text.deathSaves}
        </h2>
      </div>
      <div className="mt-1.25 flex flex-row items-center justify-between">
        <div className="flex flex-col">
          <p className="m-0">{text.failure}</p>
          <DeathSaveIndicators
            activeIndicatorCount={characterSheet.hitPoints.deathSaves.failure}
            indicatorType="failure"
            size="large"
            onIndicatorClick={(_, isActive) =>
              handleIndicatorClick("failure", isActive)
            }
          />
        </div>
        <div className="flex flex-col">
          <p className="m-0">{text.success}</p>
          <DeathSaveIndicators
            activeIndicatorCount={characterSheet.hitPoints.deathSaves.success}
            indicatorType="success"
            size="large"
            onIndicatorClick={(_, isActive) =>
              handleIndicatorClick("success", isActive)
            }
          />
        </div>
      </div>
    </div>
  );
}
