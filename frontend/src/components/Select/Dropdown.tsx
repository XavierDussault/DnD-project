import SectionText from "@/locales/interfaces/SourceCategoryText";
import type { CSSProperties, RefObject } from "react";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ControllerRenderProps } from "react-hook-form";
import {
  Option,
  SectionedOptions,
} from "~dtos/constants/classes/character-class";
import SelectOption from "./SelectOption";

interface DropdownProps {
  readonly dropdownRef?: React.RefObject<HTMLDivElement | null>;
  readonly anchorRef?: RefObject<HTMLElement | null>;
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
  anchorRef = undefined,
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
  useEffect(() => {
    if (!isOpen) {
      return () => {};
    }
    const close = () => setIsOpen(false);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [isOpen, setIsOpen]);

  const [anchorRectState, setAnchorRectState] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (isOpen) {
      const rect = anchorRef?.current?.getBoundingClientRect();
      if (rect) {
        setAnchorRectState(rect);
      }
    } else {
      const t = setTimeout(() => setAnchorRectState(null), 160);
      return () => clearTimeout(t);
    }
    return () => {};
  }, [isOpen, anchorRef]);

  const style = useMemo((): CSSProperties | null => {
    const rect =
      anchorRectState ?? anchorRef?.current?.getBoundingClientRect?.();
    if (!rect) {
      return null;
    }
    const base: CSSProperties = {
      position: "fixed",
      left: Math.max(0, rect.left),
      width: rect.width,
      zIndex: 9999,
      transform: "translateZ(0)",
    };
    if (openDirection === "up") {
      base.bottom = Math.max(0, window.innerHeight - rect.top);
    } else {
      base.top = rect.bottom;
    }
    return base;
  }, [anchorRectState, anchorRef, openDirection]);
  const sortOptions = (a: Option, b: Option) =>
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

  if (typeof document === "undefined" || !style) {
    return null;
  }

  const dropdown = (
    <div
      ref={dropdownRef}
      style={style}
      className={`w-full max-w-[calc(100vw-8px)] overflow-hidden rounded-md bg-white shadow-lg duration-150 ${
        isOpen
          ? "max-h-50 border opacity-100"
          : "max-h-0 opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      <div className="overflow-hidden">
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
