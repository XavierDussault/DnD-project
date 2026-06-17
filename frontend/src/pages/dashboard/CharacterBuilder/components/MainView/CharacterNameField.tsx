import { InputField } from "@/components/Base/Form/InputField";
import { useFormContext } from "react-hook-form";
import { CharacterUpdatable } from "~dtos/dto/character-dto";

interface CharacterNameFieldProps {
  readonly characterName?: string;
  readonly onUpdateName: (value: string) => void;
  readonly label: string;
}

export default function CharacterNameField({
  characterName,
  onUpdateName,
  label,
}: Readonly<CharacterNameFieldProps>) {
  const { setValue } = useFormContext<CharacterUpdatable>();

  function updateCharacterName(value: string) {
    const name = value.trim();

    if (name !== characterName) {
      onUpdateName(name);
    }

    if (!name.length) {
      setValue("name", characterName ?? "New Character");
    }
  }

  return (
    <InputField
      label={label}
      name="name"
      onBlur={(e) => updateCharacterName(e.currentTarget.value)}
    />
  );
}
