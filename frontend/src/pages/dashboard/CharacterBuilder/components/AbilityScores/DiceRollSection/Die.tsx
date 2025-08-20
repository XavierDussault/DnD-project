interface Props {
  readonly die: number;
  readonly isLast: boolean;
}

export default function Die({ die, isLast }: Props) {
  return (
    <div
      className={`mx-0.5 mb-0.5 mt-0 size-5 rounded-[4px] leading-normal text-white ${
        isLast ? "bg-[#75838b]" : "bg-[#1c9aef]"
      }`}
    >
      {die}
    </div>
  );
}
