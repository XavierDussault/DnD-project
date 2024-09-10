import { Combobox } from "@headlessui/react";
import { CheckIcon } from "@heroicons/react/20/solid";

function classNames(...classes: (string | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}

interface IdentifiableName {
  id: string;
  name: string;
}

interface ItemsOptionsProps<T extends IdentifiableName> {
  items: T[];
}

function ItemsOptions<T extends IdentifiableName>({
  items,
}: ItemsOptionsProps<T>) {
  return (
    <Combobox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
      {items.map((item) => (
        <Combobox.Option
          key={item.id}
          value={item}
          className={({ active }) =>
            classNames(
              "relative cursor-pointer select-none py-2 pl-8 pr-4",
              active
                ? "bg-skin-button-accent text-skin-base"
                : "text-skin-base",
            )
          }
        >
          {({ active, selected }) => (
            <>
              <span
                className={classNames(
                  "block truncate",
                  selected && "font-semibold",
                )}
              >
                {item.name}
              </span>

              {selected && (
                <span
                  className={classNames(
                    "absolute inset-y-0 left-0 flex items-center pl-1.5",
                    active ? "text-skin-base" : "text-primary/80",
                  )}
                >
                  <CheckIcon className="size-5" aria-hidden="true" />
                </span>
              )}
            </>
          )}
        </Combobox.Option>
      ))}
    </Combobox.Options>
  );
}

export default ItemsOptions;
