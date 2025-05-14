import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";

interface Props {
  readonly characterClass?: CharacterClass;
  readonly text: ClassModalText["description"];
  readonly classNames: CharacterClassText;
  readonly lang: string;
}

function ClassModalDescription({
  characterClass = undefined,
  text,
  classNames,
  lang,
}: Props) {
  function displayPrimaryAbility(
    primaryAbility: Ability | Ability[] | { or: Ability[] },
  ): string {
    if (Array.isArray(primaryAbility)) {
      return primaryAbility
        .map((ability) => [text.abilities[ability]])
        .join(" & ");
    }
    if (typeof primaryAbility === "object" && "or" in primaryAbility) {
      return primaryAbility.or
        .map((ability) => [text.abilities[ability]])
        .join(" ou ");
    }
    return text.abilities[primaryAbility];
  }

  const savingThrowsText: string[] =
    characterClass?.proficiencies.savingThrows.map(
      (ability) => text.abilities[ability],
    ) ?? [];
  return (
    <div>
      <div className="float-right mb-[10px] ml-[10px]">
        <div>
          <img
            className="size-[100px] rounded-[3px]"
            src={characterClass?.imageUrl ?? ""}
            alt=""
          />
        </div>
      </div>
      <div className="mb-[15px] mt-0 text-left font-roboto text-2xl leading-[1.2]">
        {classNames[characterClass?.type ?? ClassName.BARBARIAN]}
      </div>
      <div>
        <p className="mb-[15px]">
          {lang === "en"
            ? characterClass?.descriptionEn
            : characterClass?.descriptionFr}
        </p>
        <p className="mb-[15px] font-roboto-condensed text-sm">
          <strong>{text.hitDie}:</strong>
          {" d"}
          {characterClass?.hitDie}
          <br />
          <strong>{text.primaryAbility}:</strong>{" "}
          {characterClass?.primaryAbility &&
            displayPrimaryAbility(characterClass.primaryAbility)}
          <br />
          <strong>{text.saves}:</strong> {savingThrowsText.join(" & ")}
        </p>
      </div>
    </div>
  );
}
export default ClassModalDescription;
