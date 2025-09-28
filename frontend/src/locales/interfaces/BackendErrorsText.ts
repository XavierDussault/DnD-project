import { ErrorContent } from "./ErrorContent";

export default interface BackendErrorsText {
  unexpected: ErrorContent;
  expected: ErrorContent;
  Forbidden: ErrorContent;
  AccountNotFoundException: ErrorContent;
  CharacterNotFoundException: ErrorContent;
  UnhandledActionException: ErrorContent;
  TooMuchCharacterException: ErrorContent;
}
