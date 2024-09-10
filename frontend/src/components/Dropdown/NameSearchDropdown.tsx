import { Combobox } from "@headlessui/react";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import ItemsOptions from "./ItemsOptions";
import LoadingOptions from "./LoadingOptions";
import { NoItemsFoundOption } from "./NoItemsFoundOptions";

interface IdentifiableName {
  readonly id: string;
  readonly name: string;
}

// TODO: why a generic here?
interface Props<T extends IdentifiableName> {
  readonly label?: null | string;
  readonly items: T[];
  readonly areItemsPending?: boolean;
  readonly isError?: boolean;
  readonly onItemSelected: (item: T) => void;
  readonly onSearching?: () => void;
}

export function NameSearchDropdown<T extends IdentifiableName>({
  label = null,
  items,
  areItemsPending = false,
  isError = false,
  onItemSelected,
  onSearching = () => {},
}: Props<T>) {
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<T | null>(null);

  const handleSelectedItemChange = (item: T) => {
    setSelectedItem(item);
    onItemSelected(item);
  };

  const filteredItems =
    query === ""
      ? items
      : items.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase()),
        );

  const options = () => {
    if (areItemsPending) {
      return <LoadingOptions />;
    }
    if (isError) {
      return (
        <NoItemsFoundOption
          label="Error. Please try again later."
          color="text-red-500"
        />
      );
    }
    if (filteredItems.length <= 0) {
      return <NoItemsFoundOption label="No results found" />;
    }
    return <ItemsOptions items={filteredItems} />;
  };

  return (
    <Combobox
      className="w-1/3 max-w-lg"
      as="div"
      value={selectedItem}
      onChange={handleSelectedItemChange}
      onClick={() => {
        if (onSearching) {
          onSearching();
        }
      }}
    >
      {label && (
        <Combobox.Label className="text-skin-base block text-sm font-medium leading-6">
          {label}
        </Combobox.Label>
      )}
      <div className="relative mt-2">
        <Combobox.Input
          className="bg-skin-fill text-skin-base w-full rounded-md border-0 py-1.5 pl-3 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-primary/80 sm:text-sm sm:leading-6"
          onChange={(event) => setQuery(event.target.value)}
          displayValue={(item: T) => item?.name}
          autoComplete="false"
        />
        <Combobox.Button
          className="absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none"
          onClick={() => {
            if (onSearching) {
              onSearching();
              setQuery("");
            }
          }}
        >
          <ChevronUpDownIcon
            className="size-5 text-gray-400"
            aria-hidden="true"
          />
        </Combobox.Button>
        {options()}
      </div>
    </Combobox>
  );
}
