import { useLocation } from "react-router-dom";

export default function useRouteData() {
  const { pathname } = useLocation();
  const pathSegments = pathname.split("/").filter(Boolean);

  const builderIndex = pathSegments.indexOf("builder");
  const charactersIndex = pathSegments.indexOf("characters");

  const characterIdFromBuilder =
    builderIndex >= 0 ? pathSegments[builderIndex + 1] : undefined;
  const characterIdFromCharacters =
    charactersIndex >= 0 ? pathSegments[charactersIndex + 1] : undefined;

  const characterId = characterIdFromBuilder ?? characterIdFromCharacters;
  const lastSegment = pathSegments.at(-1);
  const page = lastSegment === characterId ? undefined : lastSegment;

  return { characterId: characterId ?? "#", page };
}
