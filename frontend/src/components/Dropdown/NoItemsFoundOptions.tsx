import { Combobox } from "@headlessui/react";

interface Pops {
  label?: string;
  color?: "text-skin-base" | "text-red-500";
}

export function NoItemsFoundOption({
  label = "No items found",
  color = "text-skin-base",
}: Pops) {
  return (
    <Combobox.Options className="bg-skin-fill absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
      <span
        className={`relative block select-none truncate py-2 pl-8 pr-4 ${color}`}
      >
        {label}
      </span>
    </Combobox.Options>
  );
}
