import Lucide from "@/components/Base/Lucide";
import { CharacterClass } from "~dtos/constants/classes/character-class";

interface Props {
  readonly title: string;
  readonly setShowChooseClassModal: (val: boolean) => void;
  readonly setSelectedClass: (val: CharacterClass | undefined) => void;
}

function ClassModalHeader({
  title,
  setShowChooseClassModal,
  setSelectedClass,
}: Props) {
  return (
    <div className="hidden h-[60px] items-center bg-[#262e37] p-[15px] text-white sm:flex">
      <h3 className="grow overflow-hidden whitespace-nowrap font-roboto-condensed text-2xl font-bold uppercase">
        {title}
      </h3>
      <span
        className="cursor-pointer"
        onClick={() => {
          setShowChooseClassModal(false);
          setSelectedClass(undefined);
        }}
      >
        <Lucide icon="X" />
      </span>
    </div>
  );
}
export default ClassModalHeader;
