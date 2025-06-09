import { Alignment } from "~dtos/enums/alignment";

type AlignmentText = {
  [key in Alignment]: string;
};

export default AlignmentText;
