import { ClassName } from "~dtos/enums/class-name";

export interface UpdateClassLevelRequest {
  className: ClassName;
  level: number;
}
