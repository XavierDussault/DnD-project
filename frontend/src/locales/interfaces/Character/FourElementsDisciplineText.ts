import { FourElementsDisciplineName } from "~dtos/enums/four-elements-disciplines/four-elements-disciplines-name";

type FourElementsDisciplinesText = {
  [key in FourElementsDisciplineName]: string;
};

export default FourElementsDisciplinesText;
