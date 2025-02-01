import { PactBoon } from "~dtos/enums/pact-boon";

export default interface PactBoonText {
  [PactBoon.CHAIN]: string;
  [PactBoon.BLADE]: string;
  [PactBoon.TOME]: string;
}
