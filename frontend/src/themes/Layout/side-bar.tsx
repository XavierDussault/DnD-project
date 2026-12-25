import "@/assets/css/vendors/simplebar.css";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import SimpleBar from "simplebar-react";
import { useTranslation } from "react-i18next";
import Lucide from "@/components/Base/Lucide";
import Icon from "@/assets/images/favicon.svg?react";

import useNavItems from "@/hooks/useNavItems";
import {
  selectCompactMenu,
  setCompactMenu as setCompactMenuStore,
} from "../../stores/compactMenuSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { getMenu } from "@/stores/sideMenuSlice";
import { FormattedMenuGroup, nestedMenu } from "./side-menu";
import { SideMenuItem } from "./SideMenuItem";
import LanguageSelector from "./LanguageSelector";

interface SideBarProps {
  readonly activeMobileMenu: boolean;
  readonly setActiveMobileMenu: (value: boolean) => void;
  readonly setCompactMenuOnHover: (value: boolean) => void;
  readonly onboarded?: boolean;
}

function SideBar({
  setActiveMobileMenu,
  setCompactMenuOnHover,
  activeMobileMenu,
  onboarded = false,
}: SideBarProps) {
  const dispatch = useAppDispatch();
  const { i18n } = useTranslation("menu");

  const compactMenuState = useAppSelector(selectCompactMenu);
  const compactMenu = onboarded ?  compactMenuState : !onboarded;

  const setCompactMenu = (val: boolean) => {
    dispatch(setCompactMenuStore(val));
  };

  const storedLanguage = localStorage.getItem("i18nextLng");

  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    storedLanguage ?? "en",
  );

  const location = useLocation();
  const [formattedMenuGroups, setFormattedMenuGroups] = useState<
    FormattedMenuGroup[]
  >([]);

  const { navListItems } = useNavItems(
    getMenu(selectedLanguage).menuGroup,
    selectedLanguage,
  );

  const sideMenu = () => nestedMenu(navListItems, location);

  const prevNavListItemsRef = useRef(navListItems);
  const sideBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      JSON.stringify(prevNavListItemsRef.current) !==
      JSON.stringify(navListItems)
    ) {
      setFormattedMenuGroups(sideMenu());
      prevNavListItemsRef.current = navListItems;
    }
  }, [navListItems]);

  const toggleCompactMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    localStorage.setItem("compactMenu", (!compactMenuState).toString());
    setCompactMenu(!compactMenu);
  };

  // Texts are loaded on demand: fetch them before the menu renders in the new
  // language.
  const selectLanguage = (language: string) => {
    i18n
      .loadLanguages(language)
      .then(() => setSelectedLanguage(language))
      .catch(() => {});
  };

  const handleLanguageChange = async () => {
    localStorage.setItem("i18nextLng", selectedLanguage);
    await i18n.changeLanguage(selectedLanguage).then(() => {
      setFormattedMenuGroups(sideMenu());
    });
  };

  useEffect(() => {
    handleLanguageChange().catch(() => {});
  }, [selectedLanguage]);

  const compactLayout = () => {
    if (window.innerWidth <= 1600) {
      setCompactMenu(true);
    } else {
      setCompactMenu(localStorage.getItem("compactMenu") === "true");
    }
  };

  useEffect(() => {
    compactLayout();
    setFormattedMenuGroups(sideMenu());
    window.onresize = () => {
      compactLayout();
    };
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        sideBarRef.current &&
        !sideBarRef.current.contains(event.target as Node)
      ) {
        setCompactMenuOnHover(false);
        setActiveMobileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [setCompactMenuOnHover, setActiveMobileMenu]);

  const handleSideBar = (
    e: React.MouseEvent | React.FocusEvent,
    isOpen: boolean,
  ) => {
    e.preventDefault();
    setCompactMenuOnHover(isOpen);
  };

  return (
    <div
      className={clsx([
        "box w-68.75 group-[.side-menu--collapsed.side-menu--on-hover]:xl:w-68.75 group-[.side-menu--collapsed]:xl:w-22.75 relative z-20 flex h-full flex-col overflow-hidden rounded-none bg-white transition-[width] duration-300 xl:rounded-xl group-[.side-menu--collapsed.side-menu--on-hover]:xl:shadow-[6px_0_12px_-4px_#0000000f]",
      ])}
      onMouseOver={(e) => handleSideBar(e, true)}
      onMouseLeave={(e) => handleSideBar(e, false)}
      onFocus={(e) => handleSideBar(e, true)}
      onBlur={(e) => handleSideBar(e, false)}
      tabIndex={0}
      role="menu"
      ref={sideBarRef}
    >
      <div
        className={clsx([
          "h-16.25 w-68.75 group-[.side-menu--collapsed.side-menu--on-hover]:xl:w-68.75 group-[.side-menu--collapsed]:xl:w-22.75 relative z-10 flex flex-none items-center gap-3  overflow-hidden px-5 duration-300",
        ])}
      >
        <button className="flex items-center transition-[margin] duration-300 group-[.side-menu--collapsed.side-menu--on-hover]:xl:ml-0 group-[.side-menu--collapsed]:xl:ml-2">
          <div className="size-8.5 flex items-center justify-center rounded-lg  ">
            <Icon className="size-full" aria-label="logo" role="img" />
          </div>
          <div className="ml-3.5 text-xl font-medium transition-opacity group-[.side-menu--collapsed.side-menu--on-hover]:xl:inline-block group-[.side-menu--collapsed]:xl:hidden">
            D&D app
          </div>
        </button>
        <button
          onClick={toggleCompactMenu}
          className="ml-auto hidden size-5 items-center justify-center rounded-full border border-slate-600/40 transition-[opacity,rotate] hover:bg-slate-600/5 xl:flex group-[.side-menu--collapsed]:xl:rotate-180 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100 group-[.side-menu--collapsed]:xl:opacity-0"
        >
          <Lucide icon="ArrowLeft" className="size-3.5 stroke-[1.3]" />
        </button>
      </div>
      <SimpleBar
        className={clsx([
          " z-20 flex size-full flex-col overflow-y-auto overflow-x-hidden px-5 pb-3 [-webkit-mask-image:-webkit-linear-gradient(top,rgba(0,0,0,0),black_30px)] [&:-webkit-scrollbar]:w-0 [&:-webkit-scrollbar]:bg-transparent",
          " [&_.simplebar-content]:flex  [&_.simplebar-content]:h-full [&_.simplebar-content]:flex-col [&_.simplebar-content]:p-0 [&_.simplebar-track.simplebar-vertical]:mr-0.5 [&_.simplebar-track.simplebar-vertical]:w-2.5 [&_.simplebar-track.simplebar-vertical_.simplebar-scrollbar]:before:bg-slate-400/30",
        ])}
      >
        <ul className="scrollable relative">
          {formattedMenuGroups.map((menuGroup, menuKey) => (
            <>
              {menuGroup.title && (
                <li
                  className={clsx([
                    "relative mb-3 mt-5 whitespace-nowrap text-xs leading-5 text-slate-500",
                    "group-[.side-menu--collapsed]:xl:h-5 group-[.side-menu--collapsed]:xl:text-transparent group-[.side-menu--collapsed]:xl:transition-colors group-[.side-menu--collapsed]:xl:duration-100",
                    "group-[.side-menu--collapsed]:xl:before:absolute group-[.side-menu--collapsed]:xl:before:inset-x-0 group-[.side-menu--collapsed]:xl:before:text-center",
                    "group-[.side-menu--collapsed]:xl:before:text-slate-500/80 group-[.side-menu--collapsed]:xl:before:transition-opacity group-[.side-menu--collapsed]:xl:before:duration-100 group-[.side-menu--collapsed]:xl:before:content-['...']",
                    "group-[.side-menu--collapsed.side-menu--on-hover]:xl:text-slate-500/80 group-[.side-menu--collapsed.side-menu--on-hover]:xl:before:opacity-0",
                  ])}
                  key={`group-menu-${menuKey as unknown as string}`}
                >
                  {menuGroup.title}
                </li>
              )}
              {menuGroup.menu.map((menu, subMenuKey) => (
                <SideMenuItem
                  key={`menu-${subMenuKey as unknown as string}`}
                  menu={menu}
                  formattedMenuGroups={formattedMenuGroups}
                  setFormattedMenuGroups={setFormattedMenuGroups}
                />
              ))}
            </>
          ))}
        </ul>

        <LanguageSelector
          activeMobileMenu={activeMobileMenu}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={selectLanguage}
        />
      </SimpleBar>
    </div>
  );
}

export default SideBar;
