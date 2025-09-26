import "@/assets/css/themes/echo.css";
import "@/assets/css/vendors/simplebar.css";
import clsx from "clsx";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Breadcrumb from "@/components/Base/Breadcrumb";
import { Menu } from "@/components/Base/Headless";
import Lucide from "@/components/Base/Lucide";
import useSignOut from "@/hooks/auth/useSignOut";
import { selectCompactMenu } from "../../stores/compactMenuSlice";
import { useAppSelector } from "@/stores/hooks";

import icon from "@/assets/images/favicon.svg";
import SideBar from "@/themes/Layout/side-bar";
import { Account } from "~dtos/dto/account-dto";
import { handleKeyboardEvent } from "@/utils/eventHelper";

interface LayoutProps {
  readonly myAccount?: Account;
}

function Main({ myAccount = undefined }: LayoutProps) {
  const { t } = useTranslation("menu");
  const compactMenu = useAppSelector(selectCompactMenu);
  const { signOut } = useSignOut();

  const [compactMenuOnHover, setCompactMenuOnHover] = useState(false);
  const [activeMobileMenu, setActiveMobileMenu] = useState(false);
  const [topBarActive, setTopBarActive] = useState(false);

  window.onscroll = () => {
    if (document.body.scrollTop > 0 || document.documentElement.scrollTop > 0) {
      setTopBarActive(true);
    } else {
      setTopBarActive(false);
    }
  };

  return (
    <div
      className={clsx([
        "echo background group relative min-h-screen",
        "before:fixed before:top-0 before:h-[370px] before:w-screen before:bg-gradient-to-b before:from-theme-1/80 before:to-theme-2 before:transition-[opacity,height] before:duration-300 before:ease-in-out before:content-[''] [&.background--hidden]:before:opacity-0",
        "after:fixed after:top-0 after:h-[370px] after:w-screen after:bg-texture-white after:bg-contain after:bg-fixed after:bg-[center_-13rem] after:bg-no-repeat after:transition-[opacity,height] after:duration-300 after:ease-in-out after:content-[''] [&.background--hidden]:after:opacity-0",
        topBarActive && "background--hidden",
      ])}
    >
      <div
        className={clsx([
          "side-menu group fixed inset-y-0 left-0 z-50 shadow-xl transition-[margin,padding] duration-300 xl:ml-0 xl:py-3.5 xl:pl-3.5 xl:shadow-none",
          "after:fixed after:inset-0 after:bg-black/80 after:content-[''] after:xl:hidden",
          { "side-menu--collapsed": compactMenu },
          { "side-menu--on-hover": compactMenuOnHover },
          { "ml-0 after:block": activeMobileMenu },
          { "-ml-[275px] after:hidden": !activeMobileMenu },
        ])}
      >
        <div
          className={clsx([
            "fixed z-50 ml-[275px] size-10 items-center justify-center xl:hidden",
            { flex: activeMobileMenu },
            { hidden: !activeMobileMenu },
          ])}
        >
          <button
            onClick={(event) => {
              event.preventDefault();
              setActiveMobileMenu(false);
            }}
            className="ml-5 mt-5"
            onKeyDown={(e) =>
              handleKeyboardEvent(e, () => {
                e.preventDefault();
                setActiveMobileMenu(false);
              })
            }
            tabIndex={0}
          >
            <Lucide icon="X" className="size-8 text-white" />
          </button>
        </div>
        {myAccount?.onboarded && (
          <SideBar
            activeMobileMenu={activeMobileMenu}
            setActiveMobileMenu={setActiveMobileMenu}
            setCompactMenuOnHover={setCompactMenuOnHover}
            onboarded={myAccount?.onboarded}
          />
        )}

        <div className="fixed inset-x-0 top-0 mt-3.5 h-[65px] transition-[margin] duration-100 xl:ml-[275px] group-[.side-menu--collapsed]:xl:ml-[90px]">
          <div
            className={clsx([
              "top-bar group absolute inset-x-0 mx-5 h-full xl:left-3.5",
              "before:absolute before:inset-x-0 before:top-0 before:-mt-[15px] before:h-[20px] before:backdrop-blur before:content-['']",
              topBarActive && "top-bar--active",
            ])}
          >
            <div
              className="
                box group-[.top-bar--active]:box container flex size-full items-center border-transparent bg-transparent shadow-none transition-[padding,background-color,border-color] duration-300 ease-in-out
                group-[.top-bar--active]:bg-gradient-to-r group-[.top-bar--active]:from-theme-1 group-[.top-bar--active]:to-theme-2 group-[.top-bar--active]:px-5"
            >
              {myAccount && (
                <div className="flex items-center gap-1 xl:hidden">
                  <button
                    onClick={(event) => {
                      event.preventDefault();
                      setActiveMobileMenu(true);
                    }}
                    className="rounded-full p-2 text-white hover:bg-white/5"
                    onKeyDown={(e) =>
                      handleKeyboardEvent(e, () => {
                        e.preventDefault();
                        setActiveMobileMenu(true);
                      })
                    }
                    tabIndex={0}
                  >
                    <Lucide icon="AlignJustify" className="size-[18px]" />
                  </button>
                </div>
              )}

              <Breadcrumb light className="hidden flex-1 xl:block">
                <Breadcrumb.Link to="/">{t("home")}</Breadcrumb.Link>
              </Breadcrumb>

              <div className="flex flex-1 items-center">
                <div className="ml-auto flex items-center gap-1" />
                <Menu className="ml-5">
                  <Menu.Button className="image-fit size-[36px] overflow-hidden rounded-full border-[3px] border-white/[0.15] bg-white">
                    <img alt="D&D" src={icon} />
                  </Menu.Button>
                  <Menu.Items className="mt-1 w-56">
                    <Menu.Item onClick={() => signOut()}>
                      <Lucide icon="Power" className="mr-2 size-4" />
                      {t("logout")}
                    </Menu.Item>
                  </Menu.Items>
                </Menu>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={clsx([
          "mode group relative z-10 pb-16 pt-[54px] transition-[margin,width] duration-100 xl:pl-3.5",
          { "xl:ml-[275px]": !compactMenu },
          { "xl:ml-[91px]": compactMenu },
          { "mode--light": !topBarActive },
        ])}
      >
        <div className="mt-16 px-5">
          <div className="container">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
