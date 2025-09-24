interface Props {
  readonly onClose: () => void;
  readonly onConfirm: () => void;
  readonly text: { cancelButton: string; confirmButton: string };
}

function ModalButtons({ onClose, onConfirm, text }: Props) {
  return (
    <div className="flex h-[45px]  border-t border-t-[#96bf6b]">
      <div className="w-1/2">
        <button
          type="button"
          className=" block w-full rounded-none border border-transparent bg-white p-[12px] font-roboto-condensed text-sm font-bold uppercase text-[#75838b] transition-all duration-[50ms] "
          onClick={() => onClose()}
        >
          <span>{text.cancelButton}</span>
        </button>
      </div>
      <div className="w-1/2">
        <button
          type="button"
          className=" block w-full rounded-none border border-transparent bg-[#96bf6b] p-[12px] font-roboto-condensed text-sm font-bold uppercase text-white transition-all duration-[50ms] "
          onClick={() => onConfirm()}
        >
          <span>{text.confirmButton}</span>
        </button>
      </div>
    </div>
  );
}
export default ModalButtons;
