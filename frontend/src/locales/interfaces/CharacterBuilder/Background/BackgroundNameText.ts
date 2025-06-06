import { BackgroundName } from "~dtos/enums/background/background-name";

type BackgroundNameText = {
  [key in BackgroundName]: string;
};

export default BackgroundNameText;
