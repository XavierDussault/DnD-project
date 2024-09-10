import Lucide, { icons } from "@/components/Base/Lucide";

interface EmptyDataComponentProps {
  readonly title: string;
  readonly description: string;
  readonly iconName?: keyof typeof icons;
}

function EmptyDataComponent({
  title,
  description,
  iconName = "File",
}: EmptyDataComponentProps) {
  return (
    <div className="mt-1.5 flex flex-col items-center py-4">
      <Lucide
        icon={iconName}
        className="h-14 w-14 fill-primary/5 stroke-[0.2] text-primary/70"
      />
      <div className="mt-3 text-base font-medium">{title}</div>
      <div className="mt-1 px-5 text-center text-slate-500">{description}</div>
    </div>
  );
}

export default EmptyDataComponent;
