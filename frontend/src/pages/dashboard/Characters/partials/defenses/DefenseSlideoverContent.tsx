import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useFormContext } from "react-hook-form";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { DefenseType } from "~dtos/enums/defense-type";
import { AddDefenseRequest } from "~dtos/requests/characterSheet/add-defense-request";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { GroupedDefenses } from "../../utils/defenseUtils";
import CustomizableSection from "../slideover/CustomizableSection";
import ExtraDefensesSection from "./ExtraDefensesSection";
import NewDefenseSelector from "./NewDefenseSelector";
import SlideoverDefenseTypeGroup from "./SlideoverDefenseTypeGroup";

interface Props {
  readonly defenses: GroupedDefenses;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["defenses"];
}

export default function DefenseSlideoverContent({
  defenses,
  characterSheet,
  text,
}: Props) {
  const { setValue } = useFormContext();

  const { addDefense } = useCharacterSheet(characterSheet.id);

  const addDefenseHandler = (
    section: DefenseType,
    defense: AddDefenseRequest,
  ) => {
    addDefense(
      { section, data: defense },
      {
        onSuccess: () => {
          setValue("newDefenseOptionId", "");
        },
      },
    );
  };

  return (
    <>
      <SlideoverDefenseTypeGroup
        title={text.slideover.resistances}
        entries={defenses.Resistance}
        text={text}
      />
      <SlideoverDefenseTypeGroup
        title={text.slideover.immunities}
        entries={defenses.Immunity}
        text={text}
      />
      <SlideoverDefenseTypeGroup
        title={text.slideover.vulnerabilities}
        entries={defenses.Vulnerability}
        text={text}
      />
      <CustomizableSection title={text.slideover.customizationTitle}>
        <label className="bt-2 mb-0.5 block font-roboto-condensed text-base font-bold uppercase leading-normal">
          {text.slideover.defenseType}
        </label>
        <NewDefenseSelector
          defenses={characterSheet.defenses}
          text={text}
          onAddDefense={(defenseType, defense) =>
            addDefenseHandler(defenseType, defense)
          }
        />
      </CustomizableSection>
      <ExtraDefensesSection characterSheet={characterSheet} text={text} />
    </>
  );
}
