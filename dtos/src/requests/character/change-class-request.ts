import { ClassName } from "~dtos/enums/class-name";

export interface ChangeClassRequest {
  className: ClassName;
  edition?: number;
}
