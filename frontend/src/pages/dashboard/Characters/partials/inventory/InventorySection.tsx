import { ReactNode } from "react";

interface Props {
  readonly title: string;
  readonly children?: ReactNode;
}

export default function InventorySection({ title, children }: Props) {
  return (
    <div className="mb-2 last-of-type:mb-0">
      <div className="mb-2.5 border-b border-[#eaeaea] pb-0 font-roboto-condensed font-bold text-theme-1">
        <div className="uppercase">{title}</div>
      </div>
      <div>{children}</div>
    </div>
  );
}
