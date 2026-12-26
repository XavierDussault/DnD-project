import { useFormContext } from "@/hooks/useFormContext";
import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import BackgroundCharacteristicSelect from "@/pages/dashboard/CharacterBuilder/components/Background/partials/BackgroundCharacteristicSelect";
import CharacteristicInput from "@/pages/dashboard/CharacterBuilder/components/Background/partials/CharacteristicInput";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useCharacterBackground from "@/pages/dashboard/Characters/hooks/useCharacterBackground";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";

interface Props {
  readonly character: Character;
  readonly text: CharacterBackgroundText["characteristicsSection"];
  readonly lang: string;
}

export default function CharacteristicsSlideoverContent({
  character,
  text,
  lang,
}: Props) {
  const { updateChoice } = useCharacter(character.id);

  const { updateCharacteristics } = useCharacterBackground(character.id);

  const { getValues, formState } = useFormContext<Character>();

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  const handleCharacteristicChange = () => {
    const allValues = getValues();
    const dirtyFields = formState.dirtyFields.characteristics ?? {};

    const dirtyCharacteristics = Object.keys(dirtyFields).reduce(
      (acc, key) => {
        acc[key as keyof typeof allValues.characteristics] =
          allValues.characteristics[
            key as keyof typeof allValues.characteristics
          ]?.trim();
        return acc;
      },
      {} as Partial<typeof allValues.characteristics>,
    );

    if (Object.keys(dirtyCharacteristics).length > 0) {
      updateCharacteristics(dirtyCharacteristics);
    }
  };

  return (
    <div className="mt-2.5">
      <CharacterFormProvider character={character}>
        <BackgroundCharacteristicSelect
          type="alignment"
          character={character}
          onSelectionChange={handleSelectChange}
          lang={lang}
          label={text.alignment}
          text={text.select}
          sortOptions={false}
        />

        <CharacteristicInput
          label={text.faith}
          name="faith"
          onBlur={handleCharacteristicChange}
        />

        <BackgroundCharacteristicSelect
          type="lifestyle"
          character={character}
          lang={lang}
          label={text.lifestyle}
          onSelectionChange={handleSelectChange}
          text={text.select}
          sortOptions={false}
        />
        <CharacteristicInput
          label={text.hair}
          name="hair"
          onBlur={handleCharacteristicChange}
        />

        <CharacteristicInput
          label={text.skin}
          name="skin"
          onBlur={handleCharacteristicChange}
        />

        <CharacteristicInput
          label={text.eyes}
          name="eyes"
          onBlur={handleCharacteristicChange}
        />
        <div className="flex gap-2">
          <CharacteristicInput
            label={text.height}
            name="height"
            onBlur={handleCharacteristicChange}
          />
          <CharacteristicInput
            label={`${text.weight} (lbs)`}
            name="weight"
            onBlur={handleCharacteristicChange}
          />
        </div>

        <div className="flex gap-2">
          <CharacteristicInput
            label={text.age}
            name="age"
            onBlur={handleCharacteristicChange}
          />

          <CharacteristicInput
            label={text.gender}
            name="gender"
            onBlur={handleCharacteristicChange}
          />
        </div>
      </CharacterFormProvider>
    </div>
  );
}
