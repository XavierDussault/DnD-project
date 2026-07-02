import type { ReactNode } from "react";

interface Props {
  readonly isOpen: boolean;
  readonly children?: ReactNode | null;
}
export default function EquipmentSectionBody({
  isOpen,
  children = null,
}: Props) {
  return (
    <div className="text-[15px]">
      {isOpen && <div className="relative m-2.5">{children}</div>}
    </div>
  );
}
