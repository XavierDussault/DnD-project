import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Control, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Option,
  SectionedOptions,
} from "~dtos/constants/classes/character-class";
import SectionText from "@/locales/interfaces/SourceCategoryText";
import FormLabel from "../Base/Form/FormLabel";
import Lucide from "../Base/Lucide";
import Dropdown from "./Dropdown";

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
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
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
    if (!isOpen) {
      const rect = selectRef.current?.getBoundingClientRect();
      setAnchorRect(rect ?? null);
    }
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (!isOpen) {
      return () => {};
    }

    const updateAnchor = () => {
      const rect = selectRef.current?.getBoundingClientRect();
      if (rect) {
        setAnchorRect(rect);
      }
    };

    updateAnchor();

    window.addEventListener("resize", updateAnchor);
    window.addEventListener("scroll", updateAnchor, true);

    return () => {
      window.removeEventListener("resize", updateAnchor);
      window.removeEventListener("scroll", updateAnchor, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !anchorRect) {
      return () => {};
    }

    const updateDirection = () => {
      const dropdownElement = dropdownRef.current;
      if (!dropdownElement) {
        return;
      }

      const height = dropdownElement.scrollHeight;
      const spaceBelow = window.innerHeight - anchorRect.bottom;
      const spaceAbove = anchorRect.top;

      if (spaceBelow < height && spaceAbove > spaceBelow) {
        setOpenDirection("up");
      } else {
        setOpenDirection("down");
      }
    };

    requestAnimationFrame(updateDirection);

    window.addEventListener("resize", updateDirection);
    window.addEventListener("scroll", updateDirection, true);

    return () => {
      window.removeEventListener("resize", updateDirection);
      window.removeEventListener("scroll", updateDirection, true);
    };
  }, [isOpen, anchorRect]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const targetNode = event.target as Node;
      if (
        selectRef.current &&
        !selectRef.current.contains(targetNode) &&
        !(dropdownRef.current?.contains(targetNode))
      ) {
        setIsOpen(false);
      }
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
            "transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-xs rounded-md dark:bg-darkmode-800 dark:border-transparent dark:focus:ring-slate-700/50",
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
              <span className="overflow-hidden text-nowrap h-5">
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
                <Lucide icon="ChevronDown" size={20} strokeWidth={2} />
              </span>
            </button>
            <Dropdown
              dropdownRef={dropdownRef}
              anchorRect={anchorRect}
              emptyOption={emptyOption}
              field={field}
              options={options}
              sectionsText={sectionsText}
              allowEmpty={allowEmpty}
              isOpen={isOpen}
              openDirection={openDirection}
              value={value}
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
