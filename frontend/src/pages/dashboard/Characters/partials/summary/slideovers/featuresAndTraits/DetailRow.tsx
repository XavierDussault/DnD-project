import { ReactNode } from "react";

interface Props {
  readonly label: string;
  readonly children: ReactNode;
}

export default function DetailRow({ label, children }: Props) {
  return (
    <div
      className="[&>p]:first:mr-1.25 inline-block p-0 leading-[1.4] [&>p]:mb-0"
      role="listitem"
    >
      <p className=" inline-block text-[13px] font-bold leading-[1.3] text-[color-mix(in_srgb,#12181c,transparent_10%)]">
        {label}:
      </p>
      <p className="inline-block text-[13px] leading-[1.3] text-[color-mix(in_srgb,#12181c,transparent_10%)]">
        {children}
      </p>
    </div>
  );
}
