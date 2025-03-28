import { PactBoon } from "~dtos/enums/pact-boon";

type PactBoonText = {
  [key in PactBoon]: string;
};

export default PactBoonText;
