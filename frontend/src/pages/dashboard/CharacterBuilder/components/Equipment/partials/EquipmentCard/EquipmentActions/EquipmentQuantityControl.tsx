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
    <div className="min-w-75 mb-2.5 flex w-full flex-col items-center justify-center xs:flex-row">
      <div
        className={clsx([
          "flex w-full flex-col items-center justify-center xs:flex-row",
          mode === DisplayMode.REGULAR ? "max-w-62.5" : "max-w-55.5",
        ])}
      >
        <div className="mr-1.25 font-bold">{label}</div>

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
          "max-h-8.5 duration-50 inline-block rounded-sm border  text-[10px] uppercase text-white transition-all",
          mode === DisplayMode.REGULAR
            ? "py-2.25 px-3.75 border-[#96bf6b] bg-[#96bf6b]"
            : "bg-theme-1 px-2.5 py-1 *:border-theme-1",
        ])}
      >
        {submitLabel}
      </button>
    </div>
  );
}
