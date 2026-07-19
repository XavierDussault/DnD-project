import { useFormContext } from "@/hooks/useFormContext";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet, ProficiencySection } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { AddProficiencyRequest } from "~dtos/requests/characterSheet/add-proficiency-request";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import ExtraProficienciesSection from "./ExtraProficienciesSection";
import NewProficiencySelector from "./NewProficiencySelector";
import ProficiencyGroups from "./ProficiencyGroups";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["proficiencies"];
  readonly lang: string;
}

export default function ProficienciesSlideoverContent({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
}: Props) {
  const { setValue } = useFormContext();
  const { addProficiency } = useCharacterSheet(characterSheet.id);

  const addProficiencyHandler = <T extends ProficiencySection>(
    section: T,
    proficiency: AddProficiencyRequest,
  ) => {
    addProficiency(
      { section, data: proficiency },
      {
        onSuccess: () => {
          setValue("newProficiencyName", "");
        },
      },
    );
  };

  return (
    <>
      <ExtraProficienciesSection characterSheet={characterSheet} text={text} />
      <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
        {text.slideover.addNewProficiencies}
      </h2>
      <NewProficiencySelector
        proficiencies={characterSheet.proficiencies}
        text={text}
        onAddProficiency={addProficiencyHandler}
      />
      <ProficiencyGroups
        character={character}
        characterSheet={characterSheet}
        equippedItems={equippedItems}
        lang={lang}
        text={text}
        className="mt-2.5 border-t border-theme-1/60 pt-2.5"
      />
    </>
  );
}
