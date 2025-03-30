import * as lucideIcons from "lucide-react";
import { twMerge } from "tailwind-merge";

export const { icons } = lucideIcons;

interface LucideProps extends React.ComponentPropsWithoutRef<"svg"> {
  icon: keyof typeof icons;
  title?: string;
  size?: number;
}

function Lucide(props: LucideProps) {
  const { icon, className, ...computedProps } = props;
  const Component = icons[icon];
  console.log(computedProps.size);

  return (
    <Component
      {...computedProps}
      className={twMerge([
        `stroke-[${computedProps.strokeWidth ?? 1}] size-[${
          computedProps.size ?? 24
        }px]`,
        className,
      ])}
    />
  );
}

export default Lucide;
