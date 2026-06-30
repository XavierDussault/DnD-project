import Lucide from "@/components/Base/Lucide";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { ComponentType, ReactNode, SVGProps } from "react";

interface Props {
  readonly children: ReactNode;
  readonly footer?: ReactNode;
  readonly isOpen: boolean;
  readonly setIsOpen: (isOpen: boolean) => void;
  readonly icon: ComponentType<SVGProps<SVGSVGElement>>;
  readonly label: string;
  readonly isActive: boolean;
}
export default function CharacterConditionHeader({
  children,
  footer,
  isOpen,
  setIsOpen,
  icon: Icon,
  label,
  isActive,
}: Props) {
  return (
    <>
      <div
        className="flex cursor-pointer items-center bg-transparent p-0"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, () => setIsOpen(!isOpen))}
      >
        <div className="flex min-w-0 flex-1 items-center">
          <div className="min-w-0 flex-1">
            <div className="px-1.25 flex items-center py-2.5">
              <div className="flex w-full items-center">
                <div className="mr-2.5">
                  <Icon className="size-5" />
                </div>
                <div
                  className={`flex-1 text-sm ${isActive ? "font-bold" : ""}`}
                >
                  {label}
                </div>
                {children}
              </div>
            </div>
          </div>
        </div>
        <div className="size-4.5 min-w-4.5 ml-2.25 flex cursor-pointer items-center justify-center">
          <Lucide
            icon="ChevronDown"
            strokeWidth={4}
            size={18}
            className={`ml-1.25 cursor-pointer transition-all duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>
      {footer}
    </>
  );
}
