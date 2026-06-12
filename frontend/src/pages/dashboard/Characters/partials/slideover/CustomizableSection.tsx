import Lucide from "@/components/Base/Lucide";
import { ReactNode, useState } from "react";

interface Props {
    readonly children: ReactNode;
    readonly title: string;
}

export default function CustomizableSection({ children, title }: Props) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="my-2.5 border-y border-theme-1/60">
            <button
                type="button"
                className="flex w-full cursor-pointer items-center border-none bg-transparent p-0 py-2.5 text-left"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-expanded={isOpen}
            >
                <div className="flex min-w-0 flex-1 items-center">
                    <div className="min-w-0 flex-1">
                        <div className="flex items-center font-bold leading-[1.1]">{title}</div>
                    </div>
                </div>
                <div className="size-4.5 min-w-4.5 ml-2.25 flex items-center justify-center">
                    <Lucide
                        icon="ChevronUp"
                        strokeWidth={2}
                        size={18}
                        className={`ml-1.25 cursor-pointer transition-all duration-200 ${isOpen ? "" : "rotate-180"}`}
                    />
                </div>
            </button>
            <div className={`relative transition-all duration-200 ${isOpen ? "max-h-screen" : "max-h-0 overflow-hidden"}`}>
                {children}
            </div>
        </div>
    );
}
