import { SelectField } from "@/components/SelectField";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import { ClassName } from "~dtos/enums/class-name";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";

interface Props {
  readonly classNames: CharacterClassText;
  readonly characterClass?: CharacterClass;
  readonly levelLabel: string;
  readonly index: number;
  readonly onApplyUpdate: (request: UpdateClassLevelRequest) => void;
  readonly onRemoveClass: () => void;
}

function ClassManageHeader({
  classNames,
  characterClass = undefined,
  levelLabel,
  index,
  onApplyUpdate,
  onRemoveClass,
}: Props) {
  const levelOptions = Array.from({ length: 20 }, (_, i) => {
    const value = i + 1;
    return { value: value.toString(), text: value.toString() };
  });

  return (
    <div className="flex items-center">
      <div className="float-left mr-2.5">
        <img
          className="size-10 rounded-[3px]"
          src={characterClass?.imageUrl}
          alt=""
        />
      </div>
      <div className="flex flex-1 flex-col ">
        <div className="flex items-center font-roboto-condensed text-2xl font-bold leading-[1.1]">
          {characterClass && classNames[characterClass?.type]}
        </div>
      </div>
      <div className="flex items-center">
        <div className="mr-2.5 flex items-center">
          <SelectField
            label={levelLabel}
            id={`classes.${index}.level`}
            options={levelOptions}
            onChange={(e) => {
              onApplyUpdate({
                className: characterClass?.type ?? ClassName.BARBARIAN,
                level: parseInt(e.currentTarget.value, 10),
              });
            }}
          />
        </div>
        <div>
          <div
            className=" relative size-6 cursor-pointer before:relative before:left-1/2 before:top-1/2 before:ml-[-8px] before:block before:size-4 before:bg-charsheet-atlas-red before:bg-[length:50px_16px] before:content-[''] before:[background-position-x:-34px]"
            role="button"
            aria-label="Remove Class"
            onClick={() => onRemoveClass()}
          />
        </div>
      </div>
    </div>
  );
}
export default ClassManageHeader;
