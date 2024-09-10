import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

interface Props {
  readonly children: JSX.Element;
  onClose: () => void;
  smWidth?: string;
  lgWidth?: string;
}

function TransitionModal({ children, onClose, lgWidth, smWidth }: Props) {
  return (
    <Transition appear show as={Fragment}>
      <HeadlessDialog as="div" className="relative z-[60]" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-50"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gradient-to-b from-theme-1/50 to-black/50 backdrop-blur-sm" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="my-2 flex justify-center sm:mt-40">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-50"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <HeadlessDialog.Panel
                className={`relative mx-auto w-[95%] transition-transform sm:w-[${
                  smWidth || "600px"
                }] lg:w-[${lgWidth || "700px"}]`}
              >
                {children}
              </HeadlessDialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </HeadlessDialog>
    </Transition>
  );
}

export default TransitionModal;
