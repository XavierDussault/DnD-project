import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Control, Controller, ControllerRenderProps } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormLabel } from "./Base/Form";
import Lucide from "./Base/Lucide";
import SimpleBar from "simplebar";
import {
  Option,
  SectionedOptions,
} from "~dtos/constants/classes/character-class";
import SectionText from "@/locales/interfaces/SectionText";

interface Props {
  readonly name: string;
  readonly id: string;
  readonly label?: string;
  readonly description?: string;
  readonly options: Option[] | SectionedOptions[];
  readonly control?: Control<any, any>;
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
  const dropdownRef = useRef<HTMLUListElement>(null);

  const { t } = useTranslation("forms");

  const emptyOption = {
    value: "",
    text:
      placeholder ??
      t("customSelectPlaceholder", {
        name: label ? label.toLowerCase() : id.toLowerCase(),
      }),
  };

  console.log(emptyOption);

  const sectionsText: SectionText = t("sections", { returnObjects: true });

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen) {
      const dropdownElement = dropdownRef.current;
      if (dropdownElement) {
        const height = dropdownElement.scrollHeight;

        const rect = selectRef.current!.getBoundingClientRect();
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

  const renderOptions = (field: ControllerRenderProps<any, string>) => {
    if (options[0] && "section" in options[0]) {
      return (options as SectionedOptions[]).map((section, sectionIndex) => (
        <div key={sectionIndex}>
          <li className="px-3 py-1 font-bold">
            {sectionsText[section.section as keyof SectionText]}
          </li>
          {section.options.map((option, index) => (
            <li
              key={`${sectionIndex}_${index}_${option.value}`}
              className={`cursor-pointer px-3 py-2.5 hover:bg-[#f1f5f9] ${
                option.value === value
                  ? "bg-primary text-white hover:bg-primary"
                  : ""
              }`}
              onClick={() => {
                if (onChange) {
                  onChange(option.value);
                }
                field?.onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.text}
            </li>
          ))}
        </div>
      ));
    } else {
      return (options as Option[]).map((option, index) => (
        <li
          key={`${index}_${option.value}`}
          className={`cursor-pointer px-3 py-2.5 hover:bg-[#f1f5f9] ${
            option.value === value
              ? "bg-primary text-white hover:bg-primary"
              : ""
          }`}
          onClick={() => {
            if (onChange) {
              onChange(option.value);
            }
            field?.onChange(option.value);
            setIsOpen(false);
          }}
        >
          {option.text}
        </li>
      ));
    }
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
          {label && (
            <FormLabel className="mb-1 font-roboto-condensed text-base">
              {label}
            </FormLabel>
          )}

          {description && <p className="mb-1 text-sm">{description}</p>}
          <div
            className={`flex rounded-md ${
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
                <ul ref={dropdownRef} className="overflow-hidden">
                  <div className="max-h-[200px] overflow-auto">
                    {allowEmpty && (
                      <li
                        className={`cursor-pointer px-3 py-2.5 hover:bg-[#f1f5f9] ${
                          emptyOption.value === value
                            ? "bg-primary text-white hover:bg-primary"
                            : ""
                        }`}
                        onClick={() => {
                          if (onChange) {
                            onChange(emptyOption.value);
                          }
                          field?.onChange(emptyOption.value);
                          setIsOpen(false);
                        }}
                      >
                        {emptyOption.text}
                      </li>
                    )}
                    {renderOptions(field)}
                  </div>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    />
  );
}

export default CustomSelect;
