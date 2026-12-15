import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly name: string;
  readonly quantity: number;
  readonly weight: number;
  readonly containerWeight: number;
  readonly capacity?: number;
  readonly handleOpenSlideoverClick: (e: React.UIEvent) => void;
}

export default function EquipmentTableContainerRow({
  name,
  quantity,
  weight,
  containerWeight,
  capacity = undefined,
  handleOpenSlideoverClick,
}: Props) {
  return (
    <div className="mb-2.5 flex items-center border-b border-[#eaeaea] pb-0">
      <div className="min-w-0 flex-1 text-center font-roboto-condensed font-bold uppercase text-black">
        <div
          className="flex cursor-pointer items-center py-2 leading-none"
          role="button"
          onClick={handleOpenSlideoverClick}
          tabIndex={0}
          onKeyDown={(e) =>
            handleKeyboardEvent(e, () => handleOpenSlideoverClick(e))
          }
        >
          <div className="w-10"></div>
          <div className="w-50">
            {name} <span className="text-[#75838b]">{`(${quantity})`}</span>
          </div>
          <div className="w-33.75 overflow-hidden text-ellipsis pl-3 text-left font-normal normal-case">
            <span className="text-[#12181c]">
              <span>{weight}</span>
              <span className="ml-0.75 text-[10px] text-[color-mix(in_srgb,#12181c,transparent_60%)]">
                lbs.
              </span>
              {capacity !== undefined && (
                <span className="ml-1 font-normal text-[#4d575e]">
                  ({weight - containerWeight}/{capacity} lbs)
                </span>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
