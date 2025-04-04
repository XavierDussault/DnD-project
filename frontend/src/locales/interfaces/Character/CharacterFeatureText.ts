import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";

type ClassFeatureText = {
  [key in ClassFeatureName | SubClassFeatureName]: string;
};

export default ClassFeatureText;
