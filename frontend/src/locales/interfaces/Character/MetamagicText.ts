import { Metamagic } from "~dtos/enums/metamagic";

export default interface MetamagicText {
  [Metamagic.CAREFUL]: string;
  [Metamagic.DISTANT]: string;
  [Metamagic.EMPOWERED]: string;
  [Metamagic.EXTENDED]: string;
  [Metamagic.HEIGHTENED]: string;
  [Metamagic.QUICKENED]: string;
  [Metamagic.SUBTLE]: string;
  [Metamagic.TWINNED]: string;
}
