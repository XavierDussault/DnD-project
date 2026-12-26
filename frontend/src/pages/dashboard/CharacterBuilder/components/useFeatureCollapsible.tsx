import { useState } from "react";

export function useFeatureCollapsible() {
  const [isOpen, setIsOpen] = useState(false);
  return { isOpen, onOpen: setIsOpen };
}
