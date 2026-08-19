import { ReactNode } from "react";
import TogglableLayout, { TogglableLayoutProps } from "./TogglableLayout";

interface Props extends TogglableLayoutProps {
  readonly title: ReactNode;
  readonly meta?: ReactNode;
}

export default function FeatureHeaderLayout({
  title,
  meta,
  onOpen,
  isOpen,
  isMissingValue,
}: Props) {
  return (
    <TogglableLayout
      onOpen={onOpen}
      isOpen={isOpen}
      isMissingValue={isMissingValue}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center">
          <div className="min-w-0 flex-1">
            <div className="font-roboto text-[15px] font-medium leading-[1.1]">
              {title}
            </div>
            {meta && (
              <div className="mt-0.75 flex flex-wrap overflow-hidden text-ellipsis font-roboto text-[11px] leading-none text-[#12181ca3]">
                {meta}
              </div>
            )}
          </div>
        </div>
      </div>
    </TogglableLayout>
  );
}
