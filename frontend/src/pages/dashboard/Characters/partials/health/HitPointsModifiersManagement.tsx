import { InputField } from "@/components/Base/Form/InputField";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character, HealthPoints } from "~dtos/dto/character-dto";
import useCharacter from "../../hooks/useCharacter";

interface Props {
  readonly character: Character;
  readonly text: CharacterSheetText["hitPoints"];
}

export default function HitPointsModifiersManagement({
  character,
  text,
}: Props) {
  const { updateHp } = useCharacter(character.id);

  function onApplyHpChange(field: keyof HealthPoints, value: string) {
    const parsedValue =
      value && !Number.isNaN(value) ? Number.parseInt(value, 10) : null;

    if (parsedValue !== character.healthPoints[field]) {
      updateHp({
        ...character.healthPoints,
        [field]: parsedValue,
      });
    }
  }

  return (
    <div className="flex w-full flex-row justify-evenly border-b border-theme-1/60 pb-5">
      <span className="flex flex-col items-center font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]">
        {text.maxHpModifier}
        <InputField
          name="healthPoints.hpModifier"
          type="number"
          min={-99}
          max={99}
          placeholder="--"
          className="border-theme-1! text-[#12181c]! font-normal"
          containerClassName="m-0"
          onBlur={(e) => {
            onApplyHpChange("hpModifier", e.currentTarget.value);
          }}
        />
      </span>
      <span className="flex flex-col items-center font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]">
        {text.overrideMaxHp}
        <InputField
          name="healthPoints.overrideHp"
          type="number"
          min={1}
          max={999}
          placeholder="--"
          className="border-theme-1! text-[#12181c]! font-normal"
          containerClassName="m-0"
          onBlur={(e) => {
            onApplyHpChange("overrideHp", e.currentTarget.value);
          }}
        />
      </span>
    </div>
  );
}
