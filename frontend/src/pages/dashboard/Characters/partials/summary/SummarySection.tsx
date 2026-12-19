import BigFrame from "@/assets/frame/BigFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";

interface Props {
  readonly title: string;
  readonly children: React.ReactNode;
}
export default function SummarySection({ title, children }: Props) {
  const { isMediumSize } = useScreenSize();

  return (
    <div className="flex min-h-0 flex-col bg-transparent p-3 md:p-5 lg:p-0">
      {isMediumSize && (
        <div className="absolute inset-0 overflow-hidden">
          <BigFrame className="size-full" />
        </div>
      )}
      <div className="relative">
        {isMediumSize && (
          <div className="py-2.5 text-center font-roboto-condensed text-sm font-bold uppercase">
            <span className="relative">{title}</span>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
