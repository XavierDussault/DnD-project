import { FeatName } from "~dtos/enums/feat-name";

type FeatText = {
  [key in FeatName]: string;
};

export default FeatText;
