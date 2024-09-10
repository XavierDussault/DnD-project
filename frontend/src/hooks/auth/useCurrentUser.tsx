import { getCookie } from "typescript-cookie";
import { jwtDecode } from "jwt-decode";
import { AuthUser } from "./useRequireAuth";

export interface User extends AuthUser {
  displayName: string;
}

export function useCurrentUser() {
  const jwt = getCookie("jwt");
  let user: User | undefined;
  if (jwt) {
    const jwtData = jwtDecode(jwt, {});
    user = {
      email: jwtData.email,
      idToken: jwt,
      displayName: jwtData.name,
    };
  }
  return { user };
}
