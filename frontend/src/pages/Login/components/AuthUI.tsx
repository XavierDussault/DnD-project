import "firebaseui/dist/firebaseui.css";
import { useRef } from "react";
import useAuthUI from "../hooks/useAuthUI";

interface AuthUIProps {
  config: firebaseui.auth.Config;
}

function AuthUI({ config }: AuthUIProps) {
  const authUIContainerRef = useRef<HTMLDivElement>(null);
  useAuthUI(authUIContainerRef, config);

  return <div ref={authUIContainerRef} />;
}

export default AuthUI;
