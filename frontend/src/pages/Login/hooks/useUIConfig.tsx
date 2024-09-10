import { GoogleAuthProvider } from "firebase/auth";
import * as firebaseui from "firebaseui";
import { AuthResult } from "./useAuthHandler";

const defaultConfig: firebaseui.auth.Config = {
  signInFlow: "popup",
  signInOptions: [
    {
      provider: GoogleAuthProvider.PROVIDER_ID,
      scopes: [
        "https://www.googleapis.com/auth/userinfo.email",
        "https://www.googleapis.com/auth/userinfo.profile",
      ],
      customParameters: {
        prompt: "consent",
        access_type: "offline",
      },
    },
  ],
  callbacks: {
    signInSuccessWithAuthResult: () => false,
  },
  tosUrl: "/terms-of-service",
  privacyPolicyUrl() {
    window.location.assign("/privacy-policy");
  },
};

function useUIConfig(
  signInSuccessWithAuthResult: (authResult: AuthResult) => boolean
) {
  const uiConfig: firebaseui.auth.Config = {
    ...defaultConfig,
    callbacks: {
      signInSuccessWithAuthResult,
    },
  };

  return { uiConfig };
}

export default useUIConfig;
