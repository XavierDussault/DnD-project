import { InputField } from "@/components/Base/Form/InputField";
import { Characteristics } from "~dtos/dto/character-dto";

type CharacteristicField =
  | "faith"
  | "hair"
  | "skin"
  | "eyes"
  | "height"
  | "weight"
  | "age"
  | "gender";

interface Props {
  readonly name: CharacteristicField;
  readonly label: string;
  readonly onBlur: () => void;
}

export default function CharacteristicInput({ name, label, onBlur }: Props) {
  const isNumeric = name === "weight" || name === "age";

  return (
    <InputField
      label={label}
      name={`characteristics.${name satisfies keyof Characteristics}`}
      onBlur={onBlur}
      type={isNumeric ? "number" : "text"}
      step={isNumeric ? 1 : undefined}
      min={isNumeric ? 0 : undefined}
      className={isNumeric ? "py-2" : undefined}
      containerClassName="flex-1"
    />
  );
}
