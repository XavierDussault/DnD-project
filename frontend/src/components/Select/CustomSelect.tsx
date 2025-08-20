import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Control, Controller, ControllerRenderProps } from "react-hook-form";
import { useTranslation } from "react-i18next";
import SimpleBar from "simplebar";
import {
  Option,
  SectionedOptions,
} from "~dtos/constants/classes/character-class";
import SectionText from "@/locales/interfaces/SourceCategoryText";
import SelectOption from "./SelectOption";
import FormLabel from "../Base/Form/FormLabel";
import Lucide from "../Base/Lucide";

interface Props {
  readonly name: string;
  readonly id: string;
  readonly label?: string;
  readonly description?: string;
  readonly options: Option[] | SectionedOptions[];
  readonly control?: Control<any, unknown>;
  readonly value?: string | null;
  readonly placeholder?: string;
  readonly className?: string;
  readonly onChange?: (value: string) => void;
  readonly allowEmpty?: boolean;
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

  const sectionsText: SectionText = t("sections", { returnObjects: true });

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const sortOptions = (a: Option, b: Option) =>
    !isNaN(Number(a.value)) && !isNaN(Number(b.value))
      ? Number(a.value) - Number(b.value)
      : a.text.localeCompare(b.text);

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
          setOpenDirection("up");
        } else {
          setOpenDirection("down");
        }
        new SimpleBar(dropdownRef.current, { autoHide: false });
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleOptionChange(
    field: ControllerRenderProps<any, string>,
    option: Option,
  ) {
    if (onChange) {
      onChange(option.value);
    }
    field?.onChange(option.value);
    setIsOpen(false);
  }

  const renderOptions = (field: ControllerRenderProps<any, string>) => {
    if (options[0] && "section" in options[0]) {
      return (options as SectionedOptions[]).map((section, sectionIndex) => {
        const sectionKey = sectionIndex;
        return (
          section.options.length > 0 && (
            <div key={sectionKey}>
              <option className="px-3 py-1 font-bold">
                {sectionsText[section.section as keyof SectionText]}
              </option>
              {section.options.sort(sortOptions).map((option, index) => {
                const optionKey = `${sectionKey}_${index}_${option.value}`;
                return (
                  <SelectOption
                    key={optionKey}
                    text={option.text}
                    isSelected={option.value === value}
                    handleClick={() => handleOptionChange(field, option)}
                  />
                );
              })}
            </div>
          )
        );
      });
    }
    return (options as Option[]).sort(sortOptions).map((option, index) => {
      const key = `${index}_${option.value}`;
      return (
        <SelectOption
          key={key}
          text={option.text}
          isSelected={option.value === value}
          handleClick={() => handleOptionChange(field, option)}
        />
      );
    });
  };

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
            "[&[readonly]]:bg-slate-100 [&[readonly]]:cursor-not-allowed [&[readonly]]:dark:bg-darkmode-800/50",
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
                !value || value === "" ? " border-[#1c9aef]" : ""
              }`}
              onClick={toggleDropdown}
            >
              <span className="overflow-hidden text-nowrap">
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
            {isOpen && (
              <div
                className={`absolute z-20 max-h-[200px] w-full overflow-hidden rounded-md border bg-white shadow-lg ${
                  openDirection === "up" ? "bottom-full" : "top-full"
                }`}
              >
                <div ref={dropdownRef} className="overflow-hidden">
                  <div className="max-h-[200px] overflow-auto">
                    {allowEmpty && (
                      <SelectOption
                        key="emptyOption"
                        text={emptyOption.text}
                        isSelected={emptyOption.value === value}
                        handleClick={() =>
                          handleOptionChange(field, emptyOption)
                        }
                      />
                    )}
                    {renderOptions(field)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    />
  );
}

export default CustomSelect;
