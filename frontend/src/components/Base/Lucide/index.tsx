import {
  AlignJustify,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  File,
  Home,
  Lightbulb,
  Minus,
  MoreVertical,
  PenLine,
  Pencil,
  Plus,
  Power,
  Search,
  ShieldAlert,
  Sparkles,
  Trash2,
  UsersRound,
  X,
  XCircle,
} from "lucide-react";
import { twMerge } from "tailwind-merge";

// Only the icons listed here are bundled: add new ones to the import and the map.
export const icons = {
  AlignJustify,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  File,
  Home,
  Lightbulb,
  Minus,
  MoreVertical,
  PenLine,
  Pencil,
  Plus,
  Power,
  Search,
  ShieldAlert,
  Sparkles,
  Trash2,
  UsersRound,
  X,
  XCircle,
};

interface LucideProps extends React.ComponentPropsWithoutRef<"svg"> {
  icon: keyof typeof icons;
  title?: string;
  size?: number;
}

function Lucide(props: LucideProps) {
  const { icon, className, ...computedProps } = props;
  const Component = icons[icon];

  return (
    <Component
      {...computedProps}
      className={twMerge([
        `stroke-[${computedProps.strokeWidth ?? 1}] size-[${
          computedProps.size ?? 20
        }px]`,
        className,
      ])}
    />
  );
}

export default Lucide;
