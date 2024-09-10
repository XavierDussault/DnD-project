import { useTranslation } from "react-i18next";
import { MenuGroup } from "../stores/sideMenuSlice";

function useNavItems(menuGroups: MenuGroup[], lng: string) {
  const { t } = useTranslation("menu");

  const navListItems = menuGroups.map((menuGroup) => {
    if (menuGroup.title === t("manage", { lng })) {
      return {
        ...menuGroup,
        menu: menuGroup.menu,
      };
    }
    return menuGroup;
  });

  return { navListItems };
}

export default useNavItems;
