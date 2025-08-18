import { TotemAnimal } from "~dtos/enums/totem-animals";

type TotemAnimalText = {
  [key in TotemAnimal]: string;
};

export default TotemAnimalText;
