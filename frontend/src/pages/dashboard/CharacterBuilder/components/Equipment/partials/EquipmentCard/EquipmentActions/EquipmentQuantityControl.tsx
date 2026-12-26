import { FormInput } from "@/components/Base/Form";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import clsx from "clsx";

interface Props {
  readonly fieldName: string;
  readonly value: number;
  readonly maxValue: number;
  readonly label: string;
  readonly onChange: (value: number) => void;
  readonly onSubmit: () => void;
  readonly submitLabel: string;
  readonly mode?: DisplayMode;
}

export default function EquipmentQuantityControl({
  fieldName,
  value,
  maxValue,
  label,
  onChange,
  onSubmit,
  submitLabel,
  mode = DisplayMode.REGULAR,
}: Props) {
  return (
    <div
      className={`mb-2.5 flex w-full items-center justify-center ${
        mode === DisplayMode.REGULAR
          ? "min-w-75 flex-col xs:flex-row"
          : "min-w-59 flex-row"
      }`}
    >
      <div
        className={clsx([
          "flex w-full items-center justify-center",
          mode === DisplayMode.REGULAR
            ? "max-w-62.5 flex-col xs:flex-row"
            : "max-w-47.5 flex-row",
        ])}
      >
        <div className="mr-1.25 max-w-16 text-center font-bold">{label}</div>
        <div className="flex items-center">
          <button
            type="button"
            disabled={value <= 1}
            onClick={() => onChange(value - 1)}
            className={clsx([
              "duration-50 m-0 inline-block rounded-sm border border-transparent",
              "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
              " before:block before:bg-plus-minus-white before:bg-cover before:bg-no-repeat",
              mode === DisplayMode.REGULAR
                ? "before:bg-position-[-18px_0] bg-[#96bf6b] px-2 py-1.5 before:size-4"
                : "before:bg-position-[-14px_0] bg-theme-1 p-1 before:size-3",
            ])}
          >
            <span />
          </button>

          <FormInput
            className={clsx([
              `w-15 mx-0.75 text-center ${
                mode === DisplayMode.COMPACT ? "px-1.5 py-0.5" : ""
              }`,
            ])}
            min={1}
            max={maxValue}
            type="number"
            name={fieldName}
            value={value}
            onChange={(e) => onChange(Number(e.currentTarget.value))}
            onBlur={(e) => onChange(Number(e.currentTarget.value) || 1)}
          />

          <button
            type="button"
            disabled={value >= maxValue}
            onClick={() => onChange(value + 1)}
            className={clsx([
              "duration-50 m-0 inline-block rounded-sm border border-transparent ",
              "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
              "before:bg-position-[0_0] before:block before:bg-plus-minus-white before:bg-cover before:bg-no-repeat",
              mode === DisplayMode.REGULAR
                ? "bg-[#96bf6b] px-2 py-1.5 before:size-4"
                : "bg-theme-1 p-1 before:size-3",
            ])}
          >
            <span />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        className={clsx([
          "max-h-8.5 duration-50 inline-block rounded-sm border uppercase text-white transition-all",
          mode === DisplayMode.REGULAR
            ? "py-2.25 px-3.75 border-[#96bf6b] bg-[#96bf6b] text-[10px] "
            : "duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-sm border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]",
        ])}
      >
        {submitLabel}
      </button>
    </div>
  );
}
