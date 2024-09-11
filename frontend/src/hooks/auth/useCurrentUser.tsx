import { getCookie } from "typescript-cookie";
import { jwtDecode, JwtPayload } from "jwt-decode";

export interface AuthUser {
  email: string;
  idToken: string;
}

export interface User extends AuthUser {
  displayName: string;
}

interface CustomJwtPayload extends JwtPayload {
  email: string;
  name: string;
}

export function useCurrentUser() {
  const jwt = getCookie("jwt");
  let user: User | undefined;
  if (jwt) {
    const jwtData: CustomJwtPayload = jwtDecode(jwt, {});
    user = {
      email: jwtData.email,
      idToken: jwt,
      displayName: jwtData.name,
    };
  }
  return { user };
}
