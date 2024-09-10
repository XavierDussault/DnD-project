import { NavigateFunction } from "react-router-dom";
import { Menu, MenuGroup } from "../../stores/sideMenuSlice";
import { slideDown, slideUp } from "../../utils/helper";

interface Location {
  pathname: string;
  search: string;
  forceActiveMenu?: string;
}

export interface FormattedMenu extends Menu {
  active?: boolean | undefined;
  activeDropdown?: boolean;
  subMenu?: FormattedMenu[];
}

export interface FormattedMenuGroup extends MenuGroup {
  menu: FormattedMenu[];
}

// Setup side menu
const findActiveMenu = (subMenu: Menu[], location: Location): boolean => {
  let match = false;
  subMenu.forEach((item) => {
    if (
      ((location.forceActiveMenu !== undefined &&
        item.pathname === location.forceActiveMenu) ||
        (location.forceActiveMenu === undefined &&
          item.pathname === location.pathname + location.search)) &&
      !item.ignore
    ) {
      match = true;
    } else if (!match && item.subMenu) {
      match = findActiveMenu(item.subMenu, location);
    }
  });
  return match;
};

const nestedMenuItems = (menu: Menu[], location: Location) => {
  const formattedMenu: FormattedMenu[] = [];
  menu.forEach((item) => {
    const menuItem = {
      icon: item.icon,
      title: item.title,
      badge: item.badge,
      pathname: item.pathname,
      subMenu: item.subMenu,
      ignore: item.ignore,
    } as FormattedMenu;
    menuItem.active =
      ((location.forceActiveMenu !== undefined &&
        menuItem.pathname === location.forceActiveMenu) ||
        (location.forceActiveMenu === undefined &&
          menuItem.pathname === location.pathname + location.search) ||
        (menuItem.subMenu && findActiveMenu(menuItem.subMenu, location))) &&
      !menuItem.ignore;

    if (menuItem.subMenu) {
      menuItem.activeDropdown = findActiveMenu(menuItem.subMenu, location);

      // Nested menu
      const subMenu: FormattedMenu[] = [];
      nestedMenuItems(menuItem.subMenu, location).map((subMenuItem) =>
        subMenu.push(subMenuItem),
      );
      menuItem.subMenu = subMenu;
    }

    formattedMenu.push(menuItem);
  });

  return formattedMenu;
};

const nestedMenu = (menuGroups: MenuGroup[], location: Location) => {
  const formattedMenuGroup: FormattedMenuGroup[] = [];
  menuGroups.forEach((itemGroup) => {
    const menuItemGroup: FormattedMenuGroup = {
      title: itemGroup?.title,
      menu: [],
    };
    menuItemGroup.menu = nestedMenuItems(itemGroup.menu, location);
    formattedMenuGroup.push(menuItemGroup);
  });

  return formattedMenuGroup;
};
const linkTo = (menu: FormattedMenu, navigate: NavigateFunction) => {
  if (menu.subMenu) {
    menu.activeDropdown = !menu.activeDropdown;
  } else if (menu.pathname !== undefined) {
    navigate(menu.pathname);
  }
};

const enter = (el: HTMLElement) => {
  slideDown(el, 300);
};

const leave = (el: HTMLElement) => {
  slideUp(el, 300);
};

export { enter, leave, linkTo, nestedMenu };
