import { LifestyleName } from "~dtos/enums/lifestyle-name";

type LifestyleText = {
  [key in LifestyleName]: string;
};

export default LifestyleText;
