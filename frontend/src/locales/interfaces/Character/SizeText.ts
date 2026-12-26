import { Size } from "~dtos/enums/size";

type SizeText = {
  [key in Size]: string;
};

export default SizeText;
