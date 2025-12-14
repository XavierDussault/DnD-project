import { ControllerRenderProps } from "react-hook-form";
import {
  Option,
  SectionedOptions,
} from "~dtos/constants/classes/character-class";
import SectionText from "@/locales/interfaces/SourceCategoryText";
import SelectOption from "./SelectOption";

interface DropdownProps {
  readonly dropdownRef?: React.RefObject<HTMLDivElement | null>;
  readonly field: ControllerRenderProps<any, string>;
  readonly emptyOption: Option;
  readonly options: Option[] | SectionedOptions[];
  readonly allowEmpty?: boolean;
  readonly sectionsText: SectionText;
  readonly value?: string | null;
  readonly isOpen: boolean;
  readonly openDirection: string;
  readonly setIsOpen: (isOpen: boolean) => void;
  readonly onChange?: (value: string) => void;
}

export default function Dropdown({
  dropdownRef = undefined,
  field,
  emptyOption,
  options,
  allowEmpty,
  sectionsText,
  value = undefined,
  isOpen,
  openDirection,
  setIsOpen,
  onChange = undefined,
}: DropdownProps) {
  const sortOptions = (a: Option, b: Option) =>
    !isNaN(Number(a.value)) && !isNaN(Number(b.value))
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
        return (
          section.options.length > 0 && (
            <div key={sectionKey}>
              <option className="px-3 py-1 font-bold">
                {sectionsText[section.section as keyof SectionText]}
              </option>
              {section.options
                .sort(sortOptions)
                .map((option, index) =>
                  renderOption(
                    option,
                    `${sectionKey}_${index}_${option.value}`,
                  ),
                )}
            </div>
          )
        );
      });
    }
    return (options as Option[])
      .sort(sortOptions)
      .map((option, index) => renderOption(option, `${index}_${option.value}`));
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

  return (
    <div
      className={`absolute z-50 w-full overflow-hidden rounded-md bg-white shadow-lg transition-all duration-200 ${
        isOpen ? "max-h-[200px] border" : "max-h-0"
      } ${openDirection === "up" ? "bottom-full" : "top-full"}`}
    >
      <div ref={dropdownRef} className="overflow-hidden">
        <div
          role="listbox"
          tabIndex={-1}
          aria-activedescendant={value ?? undefined}
          className="max-h-[200px] overflow-auto"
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
}
