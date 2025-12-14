import { onAuthStateChanged } from "firebase/auth";
import * as firebaseui from "firebaseui";
import { RefObject, useEffect } from "react";
import { auth } from "@/hooks/auth/firebase";

function useAuthUI(
  ref: RefObject<HTMLDivElement| null> ,
  config: firebaseui.auth.Config
) {
  useEffect(() => {
    let ui = firebaseui.auth.AuthUI.getInstance();

    if (!ui) {
      ui = new firebaseui.auth.AuthUI(auth);
    } else {
      ui.reset();
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        ui?.reset();
      }
    });

    if (ref?.current) {
      ui.start(ref?.current, config);
    }

    return () => {
      unsubscribe();
      ui?.reset();
    };
  }, [ref, config]);
}

export default useAuthUI;
