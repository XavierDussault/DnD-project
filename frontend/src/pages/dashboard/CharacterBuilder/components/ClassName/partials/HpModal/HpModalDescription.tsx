import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import {
  getFixedHp,
  getTotalAverageHp,
  getTotalPossibleHp,
} from "@/pages/dashboard/Characters/utils/healthUtils";
import { Character } from "~dtos/dto/character-dto";

interface Props {
  readonly text: ManageHpModalText["description"];
  readonly character: Character;
  readonly classNames: CharacterClassText;
}

function HpModalDescription({ text, character, classNames }: Props) {
  const { equippedItems } = useCharacterEquippedItems(character);

  return (
    character && (
      <div className="my-5 flex border-y border-y-[#f1f1f1] py-5">
        <div className="w-1/2">
          <div className="mb-1.25 mt-0 text-left font-roboto-condensed text-lg leading-[1.2]">
            {text.hitDice}
          </div>
          {character?.classes.map((classLevel, index) => (
            <div key={classLevel.name}>
              <span className="mr-2 font-roboto-condensed font-bold">
                {classNames[classLevel.name]}:
              </span>
              <span>{character?.hitDice[index]}</span>
            </div>
          ))}
        </div>
        <div className="w-1/2">
          <div className="mb-1.25 mt-0 text-left font-roboto-condensed text-lg leading-[1.2]">
            {text.potentialValues.header}
          </div>
          <div>
            <span className="mr-2 font-roboto-condensed font-bold">
              {text.potentialValues.totalFixed}:
            </span>
            <span>{getFixedHp(character, equippedItems)}</span>
          </div>
          <div>
            <span className="mr-2 font-roboto-condensed font-bold">
              {text.potentialValues.totalAverage}:
            </span>
            <span>{getTotalAverageHp(character, equippedItems)}</span>
          </div>
          <div>
            <span className="mr-2 font-roboto-condensed font-bold">
              {text.potentialValues.totalPossible}:
            </span>
            <span>{getTotalPossibleHp(character, equippedItems)}</span>
          </div>
        </div>
      </div>
    )
  );
}
export default HpModalDescription;
