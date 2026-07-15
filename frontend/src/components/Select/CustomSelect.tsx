import SectionText from "@/locales/interfaces/SourceCategoryText";
import { useEffect, useRef, useState } from "react";
import { Control, Controller, FieldValues } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { twMerge } from "tailwind-merge";
import { Option, SectionedOptions } from "~dtos/types/options.type";
import FormLabel from "../Base/Form/FormLabel";
import Lucide from "../Base/Lucide";
import Dropdown from "./Dropdown";

interface Props {
  readonly name: string;
  readonly id: string;
  readonly label?: string;
  readonly description?: string;
  readonly options: Option[] | SectionedOptions[];
  readonly control?: Control<FieldValues, unknown>;
  readonly value?: string | null;
  readonly placeholder?: string;
  readonly className?: string;
  readonly onChange?: (value: string) => void;
  readonly allowEmpty?: boolean;
  readonly hasRequiredValue?: boolean;
  readonly sortOptions?: boolean;
  readonly getSectionLabel?: (section: string) => string;
}

function CustomSelect({
  name,
  id,
  label = undefined,
  description = undefined,
  options,
  control = undefined,
  value = undefined,
  placeholder = undefined,
  className = "",
  onChange = undefined,
  allowEmpty = false,
  hasRequiredValue = true,
  sortOptions = true,
  getSectionLabel = undefined,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [openDirection, setOpenDirection] = useState("down");
  const selectRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { t } = useTranslation("forms");

  const isNumberPlaceHolder = placeholder && placeholder === "--";

  const emptyOption = {
    value: "",
    text: isNumberPlaceHolder
      ? placeholder
      : placeholder ??
        t("customSelectPlaceholder", {
          name: label ? label.toLowerCase() : id.toLowerCase(),
        }),
  };

  const sectionsText = t("sections", { returnObjects: true }) as SectionText;

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen) {
      const dropdownElement = dropdownRef.current;
      if (dropdownElement) {
        const height = dropdownElement.scrollHeight;

        const rect = selectRef.current?.getBoundingClientRect();
        if (!rect) {
          return;
        }
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;

        if (spaceBelow < height && spaceAbove > spaceBelow) {
          // The dropdown direction is derived from DOM measurements.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setOpenDirection("up");
        } else {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setOpenDirection("down");
        }
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      if (selectRef.current?.contains(target)) {
        return;
      }

      if (dropdownRef.current?.contains(target)) {
        return;
      }

      setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div
          key={id}
          ref={selectRef}
          className={`relative ${twMerge([
            "disabled:bg-slate-100 disabled:cursor-not-allowed disabled:dark:bg-darkmode-800/50",
            "[[readonly]]:bg-slate-100 [[readonly]]:cursor-not-allowed [[readonly]]:dark:bg-darkmode-800/50",
            "transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-sm rounded-md dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700 dark:focus:ring-opacity-50",
            className,
          ])}`}
        >
          {label && <FormLabel>{label}</FormLabel>}

          {description && <p className="mb-1 text-sm">{description}</p>}
          <div
            className={`flex rounded-md normal-case ${
              openDirection === "up" ? "flex-col-reverse" : "flex-col"
            } ${isOpen && "border-primary/40  ring-4 ring-primary/20 "}`}
          >
            <button
              type="button"
              className={`inline-flex w-full justify-between gap-0.5 rounded-md border bg-white px-3 py-2.5 text-left ${
                hasRequiredValue && (!value || value === "")
                  ? " border-[#1c9aef]"
                  : ""
              }`}
              onClick={toggleDropdown}
            >
              <span className="overflow-hidden text-ellipsis text-nowrap leading-6">
                {options
                  .flatMap((opt) => ("options" in opt ? opt.options : [opt]))
                  .find((option: Option) => option.value === value)?.text ??
                  emptyOption.text}
              </span>

              <span
                className={`transition-transform duration-200 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                <Lucide icon="ChevronDown" />
              </span>
            </button>
            <Dropdown
              dropdownRef={dropdownRef}
              anchorRef={selectRef}
              emptyOption={emptyOption}
              field={field}
              options={options}
              sectionsText={sectionsText}
              getSectionLabel={getSectionLabel}
              allowEmpty={allowEmpty}
              isOpen={isOpen}
              openDirection={openDirection}
              value={value}
              sortOptions={sortOptions}
              setIsOpen={setIsOpen}
              onChange={onChange}
            />
          </div>
        </div>
      )}
    />
  );
}

export default CustomSelect;
