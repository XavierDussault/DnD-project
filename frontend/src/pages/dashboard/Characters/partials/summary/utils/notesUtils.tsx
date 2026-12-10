import { ReactNode } from "react";

export interface NotePart {
  key: string;
  node: ReactNode;
}

export function buildChargesNote(
  label: string,
  remainingCharges?: number,
  maxCharges?: number,
): NotePart | null {
  if (maxCharges === undefined || remainingCharges === undefined) {
    return null;
  }

  return {
    key: "charges",
    node: <span>{`${label}: ${remainingCharges}/${maxCharges}`}</span>,
  };
}
