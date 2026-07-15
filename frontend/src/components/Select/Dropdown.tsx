import SectionText from "@/locales/interfaces/SourceCategoryText";
import {
  CSSProperties,
  RefObject,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Option, SectionedOptions } from "~dtos/types/options.type";
import SelectOption from "./SelectOption";

interface DropdownProps {
  readonly dropdownRef?: RefObject<HTMLDivElement | null>;
  readonly anchorRef?: RefObject<HTMLElement | null>;
  readonly field: ControllerRenderProps<FieldValues, string>;
  readonly emptyOption: Option;
  readonly options: Option[] | SectionedOptions[];
  readonly allowEmpty?: boolean;
  readonly sectionsText: SectionText;
  readonly getSectionLabel?: (section: string) => string;
  readonly value?: string | null;
  readonly isOpen: boolean;
  readonly openDirection: string;
  readonly sortOptions: boolean;
  readonly setIsOpen: (isOpen: boolean) => void;
  readonly onChange?: (value: string) => void;
}

export default function Dropdown({
  dropdownRef = undefined,
  anchorRef = undefined,
  field,
  emptyOption,
  options,
  allowEmpty,
  sectionsText,
  getSectionLabel = undefined,
  value = undefined,
  isOpen,
  openDirection,
  sortOptions,
  setIsOpen,
  onChange = undefined,
}: DropdownProps) {
  const [style, setStyle] = useState<CSSProperties>({});

  useLayoutEffect(() => {
    if (!isOpen || !anchorRef?.current) {
      return;
    }
    const rect = anchorRef.current.getBoundingClientRect();
    const next: CSSProperties = {
      position: "fixed",
      left: rect.left,
      width: rect.width,
      zIndex: 50,
    };

    if (openDirection === "up") {
      next.bottom = window.innerHeight - rect.top;
    } else {
      next.top = rect.bottom;
    }

    setStyle(next);
  }, [isOpen, openDirection, anchorRef]);

  useEffect(() => {
    if (!isOpen) {
      return () => {};
    }

    const handleScroll = (event: Event) => {
      const target = event.target as Node | null;

      if (
        dropdownRef?.current &&
        target &&
        dropdownRef.current.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [isOpen, dropdownRef, setIsOpen]);

  const optionsSort = (a: Option, b: Option) =>
    !Number.isNaN(Number(a.value)) && !Number.isNaN(Number(b.value))
      ? Number(a.value) - Number(b.value)
      : a.text.localeCompare(b.text);

  function handleOptionChange(option: Option) {
    if (onChange) {
      onChange(option.value);
    }
    field?.onChange(option.value);
    setIsOpen(false);
  }

  const renderOptions = () => {
    if (options[0] && "section" in options[0]) {
      return (options as SectionedOptions[]).map((section, sectionIndex) => {
        const sectionKey = sectionIndex;
        const sectionLabel =
          getSectionLabel?.(section.section) ??
          sectionsText[section.section as keyof SectionText] ??
          section.section;
        return (
          section.options.length > 0 && (
            <div key={sectionKey}>
              <option className="px-3 py-1 font-bold">{sectionLabel}</option>
              {(sortOptions
                ? [...section.options].sort(optionsSort)
                : section.options
              ).map((option, index) =>
                renderOption(option, `${sectionKey}_${index}_${option.value}`),
              )}
            </div>
          )
        );
      });
    }
    const optionsList: Option[] = sortOptions
      ? [...(options as Option[])].sort(optionsSort)
      : (options as Option[]);
    return optionsList.map((option, index) =>
      renderOption(option, `${index}_${option.value}`),
    );
  };

  const renderOption = (option: Option, key: string) => {
    return (
      <SelectOption
        key={key}
        text={option.text}
        isSelected={option.value === value}
        handleClick={() => handleOptionChange(option)}
      />
    );
  };

  const dropdown = (
    <div
      style={style}
      className={`z-100! overflow-hidden rounded-md bg-white shadow-lg transition-all duration-200 ${
        isOpen ? "max-h-50 border" : "max-h-0"
      }`}
    >
      <div ref={dropdownRef} className="overflow-hidden">
        <div
          role="listbox"
          tabIndex={-1}
          aria-activedescendant={value ?? undefined}
          className="max-h-50 overflow-auto"
        >
          {allowEmpty && (
            <SelectOption
              key="emptyOption"
              text={emptyOption.text}
              isSelected={emptyOption.value === value}
              handleClick={() => {
                handleOptionChange(emptyOption);
              }}
            />
          )}
          {renderOptions()}
        </div>
      </div>
    </div>
  );

  return createPortal(dropdown, document.body);
}
