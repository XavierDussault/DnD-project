import i18next from "i18next";
import { icons } from "../components/Base/Lucide";
import "../utils/translator";

export interface MenuGroup {
  title?: string;
  menu: Menu[];
}

export interface Menu {
  icon: keyof typeof icons | string;
  title: string;
  badge?: number;
  pathname?: string;
  subMenu?: Menu[];
  ignore?: boolean;
}

export interface SideMenuState {
  menuGroup: MenuGroup[];
}

export const getMenu = (lng: string) =>
  ({
    menuGroup: [
      {
        menu: [
          {
            icon: "Home",
            pathname: "/",
            title: i18next.t("menu:home", { lng }),
          },
        ],
      },
      {
        title: i18next.t("menu:collections", { lng }),
        menu: [
          {
            icon: "UsersRound",
            title: i18next.t("menu:characters", { lng }),
            pathname: "/characters",
          },
        ],
      },
    ],
  }) as SideMenuState;
