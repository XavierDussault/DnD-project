import { BUILDER_ROUTES } from "../../CharacterBuilder/components/Menu/utils/builder-menu-routes";
import useRouteData from "./useRouteData";

export default function useNavigationData() {
  const { page, characterId } = useRouteData();

  const pageIndex = BUILDER_ROUTES.indexOf(
    page?.replace("-manage", "").replace("-help", "") ?? "settings",
  );
  const previousPage = BUILDER_ROUTES[pageIndex - 1];
  const nextPage = BUILDER_ROUTES[pageIndex + 1];

  const canNavigate = pageIndex !== -1;
  return { page, characterId, previousPage, nextPage, canNavigate };
}
