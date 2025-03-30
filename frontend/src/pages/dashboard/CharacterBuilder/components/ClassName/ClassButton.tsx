import Lucide from "@/components/Base/Lucide";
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
      <Lucide
        icon="ChevronRight"
        strokeWidth={2}
        size={32}
        className="ml-auto text-[#4b8ed7]"
      />
    </button>
  );
}
export default ClassButton;
