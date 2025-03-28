import { Metamagic } from "~dtos/enums/metamagic";

type MetamagicText = {
  [key in Metamagic]: string;
};

export default MetamagicText;
