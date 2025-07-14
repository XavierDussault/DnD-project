import { useLocation } from "react-router-dom";

export default function useRouteData() {
  const { pathname } = useLocation();
  const splittedPath = pathname.split("/");

  const page = splittedPath[splittedPath.length - 1];
  const characterId = splittedPath[splittedPath.length - 2];
  return { characterId: characterId ?? "#", page };
}
