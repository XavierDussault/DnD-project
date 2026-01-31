interface Props {
  readonly onClose: () => void;
  readonly onConfirm: () => void;
  readonly text: { cancelButton: string; confirmButton: string };
}

function ModalButtons({ onClose, onConfirm, text }: Props) {
  return (
    <div className="h-11.25 flex border-t border-t-[#96bf6b]">
      <div className="w-1/2">
        <button
          type="button"
          className=" duration-50 block w-full rounded-none border border-transparent bg-white p-3 font-roboto-condensed text-sm font-bold uppercase text-[#75838b] transition-all "
          onClick={() => onClose()}
        >
          <span>{text.cancelButton}</span>
        </button>
      </div>
      <div className="w-1/2">
        <button
          type="button"
          className=" duration-50 block w-full rounded-none border border-transparent bg-[#96bf6b] p-3 font-roboto-condensed text-sm font-bold uppercase text-white transition-all "
          onClick={() => onConfirm()}
        >
          <span>{text.confirmButton}</span>
        </button>
      </div>
    </div>
  );
}
export default ModalButtons;
