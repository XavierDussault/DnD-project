export function DistanceValue({
  value,
  unit = "ft.",
}: {
  readonly value: number;
  readonly unit?: string;
}) {
  return (
    <span className="text-[#12181c]">
      <span>{value}</span>
      <span className="ml-0.75 text-[10px] text-[color-mix(in_srgb,#12181c_60%,transparent)]">
        {unit}
      </span>
    </span>
  );
}

export function EmptyRangeValue() {
  return <span className="text-sm font-bold text-black">--</span>;
}
