import { ShapeName } from "~dtos/enums/shape-name";

export interface AreaShape {
  name: ShapeName;
  imageUrl: string;
}

export const CONE: AreaShape = {
  name: ShapeName.CONE,
  imageUrl:
    "https://www.dndbeyond.com/content/1-0-2965-0/skins/waterdeep/images/icons/areas_of_effect/cone.svg",
};

export const CUBE: AreaShape = {
  name: ShapeName.CUBE,
  imageUrl:
    "https://www.dndbeyond.com/content/1-0-2965-0/skins/waterdeep/images/icons/areas_of_effect/cube.svg",
};

export const CYLINDER: AreaShape = {
  name: ShapeName.CYLINDER,
  imageUrl:
    "https://www.dndbeyond.com/content/1-0-2965-0/skins/waterdeep/images/icons/areas_of_effect/cylinder.svg",
};

export const LINE: AreaShape = {
  name: ShapeName.LINE,
  imageUrl:
    "https://www.dndbeyond.com/content/1-0-2965-0/skins/waterdeep/images/icons/areas_of_effect/line.svg",
};

export const SPHERE: AreaShape = {
  name: ShapeName.SPHERE,
  imageUrl:
    "https://www.dndbeyond.com/content/1-0-2965-0/skins/waterdeep/images/icons/areas_of_effect/sphere.svg",
};

export const SQUARE: AreaShape = {
  name: ShapeName.SQUARE,
  imageUrl:
    "https://www.dndbeyond.com/content/1-0-2998-0/skins/waterdeep/images/icons/areas_of_effect/square.svg",
};
