import "@/assets/css/themes/echo.css";
import "@/assets/css/vendors/simplebar.css";
import clsx from "clsx";
import { createRef, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Transition } from "react-transition-group";
import SimpleBar from "simplebar";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import Lucide, { icons } from "@/components/Base/Lucide";
import icon from "@/assets/images/favicon.svg";

import useNavItems from "@/hooks/useNavItems";
import {
  selectCompactMenu,
  setCompactMenu as setCompactMenuStore,
} from "../../stores/compactMenuSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { getMenu } from "@/stores/sideMenuSlice";
import {
  enter,
  FormattedMenuGroup,
  leave,
  linkTo,
  nestedMenu,
} from "./side-menu";
import { getLanguages } from "@/pages/dashboard/Characters/utils/constants";
import CustomSelect from "@/components/Select/CustomSelect";

interface SideBarProps {
  readonly activeMobileMenu: boolean;
  setCompactMenuOnHover(value: boolean): void;
  readonly onboarded?: boolean;
}

function SideBar({
  setCompactMenuOnHover,
  activeMobileMenu,
  onboarded = false,
}: SideBarProps) {
  const dispatch = useAppDispatch();
  const { i18n } = useTranslation("menu");

  const compactMenuState = useAppSelector(selectCompactMenu);
  const compactMenu = !onboarded ? !onboarded : compactMenuState;

  const setCompactMenu = (val: boolean) => {
    dispatch(setCompactMenuStore(val));
  };
  const storedLanguage = localStorage.getItem("i18nextLng");
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    storedLanguage ?? "en",
  );

  const { control } = useForm();

  const location = useLocation();
  const navigate = useNavigate();
  const [formattedMenuGroups, setFormattedMenuGroups] = useState<
    FormattedMenuGroup[]
  >([]);
  const { navListItems } = useNavItems(
    getMenu(selectedLanguage).menuGroup,
    selectedLanguage,
  );

  const sideMenu = () => nestedMenu(navListItems, location);

  const prevNavListItemsRef = useRef(navListItems);

  useEffect(() => {
    if (
      JSON.stringify(prevNavListItemsRef.current) !==
      JSON.stringify(navListItems)
    ) {
      setFormattedMenuGroups(sideMenu());
      prevNavListItemsRef.current = navListItems;
    }
  }, [navListItems]);

  const handleLanguageChange = async () => {
    localStorage.setItem("i18nextLng", selectedLanguage);
    await i18n.changeLanguage(selectedLanguage).then(() => {
      setFormattedMenuGroups(sideMenu());
    });
  };

  const scrollableRef = createRef<HTMLDivElement>();

  const toggleCompactMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    localStorage.setItem("compactMenu", (!compactMenuState).toString());
    setCompactMenu(!compactMenu);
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
    if (scrollableRef.current) {
      new SimpleBar(scrollableRef.current);
    }
    compactLayout();
    setFormattedMenuGroups(sideMenu());
    window.onresize = () => {
      compactLayout();
    };
  }, [location]);

  return (
    <div
      className={clsx([
        "box relative z-20 flex h-full w-[275px] flex-col overflow-hidden rounded-none bg-white transition-[width] duration-300 xl:rounded-xl group-[.side-menu--collapsed.side-menu--on-hover]:xl:w-[275px] group-[.side-menu--collapsed]:xl:w-[91px] group-[.side-menu--collapsed.side-menu--on-hover]:xl:shadow-[6px_0_12px_-4px_#0000000f]",
      ])}
      onMouseOver={(event) => {
        event.preventDefault();
        setCompactMenuOnHover(true);
      }}
      onMouseLeave={(event) => {
        event.preventDefault();
        setCompactMenuOnHover(false);
      }}
    >
      <div
        className={clsx([
          "relative z-10 flex h-[65px] w-[275px] flex-none items-center overflow-hidden px-5 duration-300  group-[.side-menu--collapsed.side-menu--on-hover]:xl:w-[275px] group-[.side-menu--collapsed]:xl:w-[91px] gap-3",
        ])}
      >
        <a
          href=""
          className="flex items-center transition-[margin] duration-300 group-[.side-menu--collapsed.side-menu--on-hover]:xl:ml-0 group-[.side-menu--collapsed]:xl:ml-2"
        >
          <div className="flex size-[34px] items-center justify-center rounded-lg  ">
            <img alt="logo" src={icon} />
          </div>
          <div className="ml-3.5 text-xl font-medium transition-opacity group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100 group-[.side-menu--collapsed]:xl:opacity-0">
            D&D app
          </div>
        </a>
        <a
          href=""
          onClick={toggleCompactMenu}
          className="ml-auto hidden size-[20px] items-center justify-center rounded-full border border-slate-600/40 transition-[opacity,transform] hover:bg-slate-600/5 group-[.side-menu--collapsed]:xl:rotate-180 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100 group-[.side-menu--collapsed]:xl:opacity-0 xl:flex"
        >
          <Lucide icon="ArrowLeft" className="size-3.5 stroke-[1.3]" />
        </a>
      </div>
      <div
        ref={scrollableRef}
        className={clsx([
          " z-20 flex size-full flex-col overflow-y-auto overflow-x-hidden px-5 pb-3 [-webkit-mask-image:-webkit-linear-gradient(top,rgba(0,0,0,0),black_30px)] [&:-webkit-scrollbar]:w-0 [&:-webkit-scrollbar]:bg-transparent",
          " [&_.simplebar-content]:flex  [&_.simplebar-content]:h-full [&_.simplebar-content]:flex-col [&_.simplebar-content]:p-0 [&_.simplebar-track.simplebar-vertical]:mr-0.5 [&_.simplebar-track.simplebar-vertical]:w-[10px] [&_.simplebar-track.simplebar-vertical_.simplebar-scrollbar]:before:bg-slate-400/30",
        ])}
      >
        <ul className="scrollable">
          {/* BEGIN: First Child */}
          {formattedMenuGroups.map((menuGroup, menuKey) => (
            <>
              {menuGroup.title && (
                <li
                  className="side-menu__divider relative"
                  key={`group-menu-${menuKey as unknown as string}`}
                >
                  {menuGroup.title}
                </li>
              )}
              {menuGroup.menu.map((menu, subMenuKey) => (
                <li key={`menu-${subMenuKey as unknown as string}`}>
                  <a
                    href=""
                    className={clsx([
                      "side-menu__link",
                      { "side-menu__link--active": menu.active },
                      {
                        "side-menu__link--active-dropdown": menu.activeDropdown,
                      },
                    ])}
                    onClick={(event: React.MouseEvent) => {
                      event.preventDefault();
                      linkTo(menu, navigate);
                      setFormattedMenuGroups([...formattedMenuGroups]);
                    }}
                  >
                    {Object.prototype.hasOwnProperty.call(icons, menu.icon) && (
                      <Lucide
                        icon={menu.icon as keyof typeof icons}
                        className="side-menu__link__icon"
                      />
                    )}
                    {menuGroup.title === "1 on 1s" && (
                      <img
                        src={!menu.icon ? icon : menu.icon}
                        alt={menu.title}
                        className="side-menu__link__icon h-8 w-8 max-h-8	max-w-8 rounded-full"
                      />
                    )}
                    <div className="side-menu__link__title">{menu.title}</div>
                    {menu.badge && (
                      <div className="side-menu__link__badge">{menu.badge}</div>
                    )}
                    {menu.subMenu && (
                      <Lucide
                        icon="ChevronDown"
                        className="side-menu__link__chevron"
                      />
                    )}
                  </a>
                  {/* BEGIN: Second Child */}
                  {menu.subMenu && (
                    <Transition
                      in={menu.activeDropdown}
                      onEnter={enter}
                      onExit={leave}
                      timeout={300}
                    >
                      <ul
                        className={clsx([
                          "",
                          { block: menu.activeDropdown },
                          { hidden: !menu.activeDropdown },
                        ])}
                      >
                        {menu.subMenu.map((subMenu, subSubMenuKey) => (
                          <li
                            key={`sub-menu-${
                              subSubMenuKey as unknown as string
                            }`}
                          >
                            <a
                              href=""
                              className={clsx([
                                "side-menu__link",
                                {
                                  "side-menu__link--active": subMenu.active,
                                },
                                {
                                  "side-menu__link--active-dropdown":
                                    subMenu.activeDropdown,
                                },
                              ])}
                              onClick={(event: React.MouseEvent) => {
                                event.preventDefault();
                                linkTo(subMenu, navigate);
                                setFormattedMenuGroups([
                                  ...formattedMenuGroups,
                                ]);
                              }}
                            >
                              <div className="side-menu__link__title">
                                {subMenu.title}
                              </div>
                              {subMenu.badge && (
                                <div className="side-menu__link__badge">
                                  {subMenu.badge}
                                </div>
                              )}
                              {subMenu.subMenu && (
                                <Lucide
                                  icon="ChevronDown"
                                  className="side-menu__link__chevron"
                                />
                              )}
                            </a>
                            {/* BEGIN: Third Child */}
                            {subMenu.subMenu && (
                              <Transition
                                in={subMenu.activeDropdown}
                                onEnter={enter}
                                onExit={leave}
                                timeout={300}
                              >
                                <ul
                                  className={clsx([
                                    "",
                                    {
                                      block: subMenu.activeDropdown,
                                    },
                                    { hidden: !subMenu.activeDropdown },
                                  ])}
                                >
                                  {subMenu.subMenu.map(
                                    (lastSubMenu, lastSubMenuKey) => (
                                      <li
                                        key={`last-sub-menu-${
                                          lastSubMenuKey as unknown as string
                                        }`}
                                      >
                                        <a
                                          href=""
                                          className={clsx([
                                            "side-menu__link",
                                            {
                                              "side-menu__link--active":
                                                lastSubMenu.active,
                                            },
                                            {
                                              "side-menu__link--active-dropdown":
                                                lastSubMenu.activeDropdown,
                                            },
                                          ])}
                                          onClick={(
                                            event: React.MouseEvent,
                                          ) => {
                                            event.preventDefault();
                                            linkTo(lastSubMenu, navigate);
                                            setFormattedMenuGroups([
                                              ...formattedMenuGroups,
                                            ]);
                                          }}
                                        >
                                          {lastSubMenu.icon &&
                                            Object.prototype.hasOwnProperty.call(
                                              icons,
                                              lastSubMenu.icon,
                                            ) && (
                                              <Lucide
                                                icon={
                                                  lastSubMenu.icon as keyof typeof icons
                                                }
                                                className="side-menu__link__icon"
                                              />
                                            )}

                                          <div className="side-menu__link__title">
                                            {lastSubMenu.title}
                                          </div>
                                          {lastSubMenu.badge && (
                                            <div className="side-menu__link__badge">
                                              {lastSubMenu.badge}
                                            </div>
                                          )}
                                        </a>
                                      </li>
                                    ),
                                  )}
                                </ul>
                              </Transition>
                            )}
                            {/* END: Third Child */}
                          </li>
                        ))}
                      </ul>
                    </Transition>
                  )}
                  {/* END: Second Child */}
                </li>
              ))}
            </>
          ))}
          {/* END: First Child */}
        </ul>

        <div className="mt-auto w-full">
          <CustomSelect
            id="language"
            options={getLanguages()}
            name="language"
            value={selectedLanguage}
            control={control}
            onChange={(language) => setSelectedLanguage(language)}
            className={clsx([
              "mt-3 w-full",
              {
                " group-[.side-menu--collapsed.side-menu--on-hover]:block group-[.side-menu--collapsed]:hidden":
                  !activeMobileMenu,
              },
            ])}
          />
          <div
            className={clsx([
              "hidden text-center",
              {
                "group-[.side-menu--collapsed.side-menu--on-hover]:hidden group-[.side-menu--collapsed]:block":
                  !activeMobileMenu,
              },
            ])}
          >
            <span className="uppercase">
              {getLanguages().find(
                (language) => language.value === selectedLanguage,
              )?.value ?? "EN"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideBar;
