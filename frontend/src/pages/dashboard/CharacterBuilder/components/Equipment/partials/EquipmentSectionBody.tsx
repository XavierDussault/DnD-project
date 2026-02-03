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
    <div className="m-2.5 relative">
      <div>{isOpen && children}</div>
    </div>
  );
}
