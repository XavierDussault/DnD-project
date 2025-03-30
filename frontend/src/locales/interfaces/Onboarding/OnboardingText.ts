export default interface OnboardingText {
  welcome: {
    hello: string;
    message: string;
    description: string;
  };
  chooseUsername: {
    title: string;
    userName: string;
    userNamePlaceholder: string;
    userNameRule: string;
  };
  actions: {
    next: string;
    previous: string;
    finish: string;
  };
}
