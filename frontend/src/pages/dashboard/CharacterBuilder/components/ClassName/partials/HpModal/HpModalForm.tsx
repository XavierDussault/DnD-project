import { InputField } from "@/components/Base/Form/InputField";
import { useFormContext } from "@/hooks/useFormContext";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import {
  getFixedHp,
  getTotalPossibleRolledHp,
} from "@/pages/dashboard/Characters/utils/healthUtils";
import { Character } from "~dtos/dto/character-dto";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

interface Props {
  readonly text: ManageHpModalText["form"];
  readonly character: Character;
  readonly onValueChanged: (character: Character) => void;
}

function HpModalForm({ text, character, onValueChanged }: Props) {
  const { getValues, setValue } = useFormContext<Character>();
  const characterValues = getValues();
  const { equippedItems } = useCharacterEquippedItems(character);

  return (
    <div className="mx-auto mb-5 mt-0 flex">
      <div className="px-1.25 w-1/3 py-0 pl-0">
        {character?.preferences.hitPointType === HitPointsManagement.FIXED ? (
          <div>
            <div className=" mb-2 text-center font-bold leading-normal">
              {text.fixedHp}
            </div>
            <div className="text-center text-[20px] leading-10">
              {getFixedHp(character, equippedItems)}
            </div>
          </div>
        ) : (
          <div className="m-0">
            <InputField
              name="healthPoints.rolledHp"
              label={text.rolledHp}
              type="number"
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const numericValue = value.length
                  ? Number.parseInt(value, 10)
                  : undefined;
                const maxValue = getTotalPossibleRolledHp(
                  character?.hitDice ?? [],
                );
                const cappedValue =
                  numericValue && numericValue < maxValue
                    ? numericValue
                    : maxValue;
                setValue(
                  "healthPoints.rolledHp",
                  cappedValue > 0 ? cappedValue : 1,
                );
                onValueChanged(characterValues);
              }}
            />
          </div>
        )}
      </div>

      <div className="px-1.25 w-1/3 py-0 pl-0">
        <div className="m-0">
          <InputField
            name="healthPoints.hpModifier"
            label={text.hpModifier}
            type="number"
            onBlur={(e) => {
              const { value } = e.currentTarget;
              const numericValue = value.length
                ? Number.parseInt(value, 10)
                : undefined;
              setValue(
                "healthPoints.hpModifier",
                numericValue === 0 ? undefined : numericValue,
              );
              onValueChanged(characterValues);
            }}
          />
        </div>
      </div>
      <div className="px-1.25 w-1/3 py-0 pl-0">
        <div className="m-0">
          <InputField
            name="healthPoints.overrideHp"
            label={text.overrideHp}
            type="number"
            onBlur={(e) => {
              const { value } = e.currentTarget;
              const numericValue = value.length
                ? Number.parseInt(value, 10)
                : undefined;
              const fieldValue =
                numericValue && numericValue > 0 ? numericValue : 1;
              setValue(
                "healthPoints.overrideHp",
                numericValue ? fieldValue : numericValue,
              );

              onValueChanged(characterValues);
            }}
          />
        </div>
      </div>
    </div>
  );
}
export default HpModalForm;
