import TogglableLayout from "../../TogglableLayout";

interface Props {
  readonly title: string;
  readonly subtitles?: string[];
  readonly isOpen: boolean;
  readonly onOpen: (value: boolean) => void;
}

function ToggableHeader({ title, subtitles = [], isOpen, onOpen }: Props) {
  return (
    <TogglableLayout isOpen={isOpen} onOpen={onOpen}>
      <div className="flex w-full items-center gap-2 ">
        <div className="font-roboto text-[15px] font-medium leading-[1.1]">
          {title}
          {subtitles.length > 0 && (
            <div className="flex flex-wrap overflow-hidden text-ellipsis text-xs text-[#75838b] font-normal">
              <div>{subtitles.join(" • ")}</div>
            </div>
          )}
        </div>
      </div>
    </TogglableLayout>
  );
}

export default ToggableHeader;
