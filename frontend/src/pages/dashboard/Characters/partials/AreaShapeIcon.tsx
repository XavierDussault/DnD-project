import ConeIcon from "@/assets/icons/area/Cone.svg?react";
import CubeIcon from "@/assets/icons/area/Cube.svg?react";
import CylinderIcon from "@/assets/icons/area/Cylinder.svg?react";
import LineIcon from "@/assets/icons/area/Line.svg?react";
import SphereIcon from "@/assets/icons/area/Sphere.svg?react";
import SquareIcon from "@/assets/icons/area/Square.svg?react";

import { ComponentType, SVGProps } from "react";
import { ShapeName } from "~dtos/enums/shape-name";

const areaShapeIcons: Record<
  ShapeName,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  [ShapeName.CONE]: ConeIcon,
  [ShapeName.CUBE]: CubeIcon,
  [ShapeName.CYLINDER]: CylinderIcon,
  [ShapeName.LINE]: LineIcon,
  [ShapeName.SPHERE]: SphereIcon,
  [ShapeName.SQUARE]: SquareIcon,
};

interface Props {
  readonly shapeName: ShapeName;
  readonly className?: string;
}

export default function AreaShapeIcon({ shapeName, className }: Props) {
  const Icon = areaShapeIcons[shapeName];

  return <Icon className={className} />;
}
