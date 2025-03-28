import { EldritchInvocationName } from "~dtos/enums/eldritch-invocation/eldritch-invocation-name";

type EldritchInvocationText = {
  [key in EldritchInvocationName]: string;
};

export default EldritchInvocationText;
