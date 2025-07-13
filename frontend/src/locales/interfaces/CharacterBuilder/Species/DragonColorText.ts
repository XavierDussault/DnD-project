import { DragonColor } from "~dtos/enums/draconic-ancestry/dragon-color";

type DragonColorText = {
  [key in DragonColor]: string;
};

export default DragonColorText;
