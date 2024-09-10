import { Combobox } from "@headlessui/react";
import LoadingIcon from "../Base/LoadingIcon";

function LoadingOptions() {
  return (
    <Combobox.Options className="absolute z-10 mt-1 flex max-h-60 w-full justify-center overflow-auto rounded-md bg-white py-4 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
      <LoadingIcon icon="oval" />
    </Combobox.Options>
  );
}

export default LoadingOptions;
