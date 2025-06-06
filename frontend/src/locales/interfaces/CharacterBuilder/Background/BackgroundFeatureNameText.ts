import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";

type BackgroundFeatureNameText = {
  [key in BackgroundFeatureName]: string;
};

export default BackgroundFeatureNameText;
