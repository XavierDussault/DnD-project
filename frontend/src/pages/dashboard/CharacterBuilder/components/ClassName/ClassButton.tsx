import { useTranslation } from "react-i18next";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import { ClassName } from "~dtos/enums/class-name";

interface Props {
  readonly characterClass: CharacterClass;
  readonly setSelectedClass: (val: CharacterClass) => void;
}

function ClassButton({ characterClass, setSelectedClass }: Props) {
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className.classNames",
  });

  return (
    <button
      type="button"
      className="flex max-h-none min-h-[3.313rem] w-full items-center gap-3.5 overflow-visible rounded-[10px] border border-[#dcdfe1] bg-white p-[10px] text-left"
      aria-disabled="false"
      onClick={() => setSelectedClass(characterClass)}
    >
      <img
        src={characterClass.imageUrl}
        alt={`${characterClass.type} avatar`}
        className="size-10 rounded-sm"
      />
      <div>
        <header className="flex items-center">
          <h3 className="text-lg font-bold uppercase">
            {t(characterClass?.type ?? ClassName.BARBARIAN)}
          </h3>
        </header>
        <div className="m-0 text-xs leading-none">
          <span>
            {characterClass.source} ({characterClass.edition})
          </span>
        </div>
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 512"
        width="1em"
        height="1em"
        color="currentColor"
        className="text-[#4b8ed7] h-full ml-auto w-6"
      >
        <path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z" />
      </svg>
    </button>
  );
}
export default ClassButton;
