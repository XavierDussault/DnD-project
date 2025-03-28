import { ClassFeatureName } from "~dtos/enums/class-feature-name";

type ClassFeatureText = {
  [key in ClassFeatureName]: string;
};

export default ClassFeatureText;
