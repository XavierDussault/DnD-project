import "@/assets/css/vendors/simplebar.css";
import Breadcrumb from "@/components/Base/Breadcrumb";
import { Menu } from "@/components/Base/Headless";
import Lucide from "@/components/Base/Lucide";
import useSignOut from "@/hooks/auth/useSignOut";
import { useAppSelector } from "@/stores/hooks";
import clsx from "clsx";
import { Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { selectCompactMenu } from "../../stores/compactMenuSlice";

import Icon from "@/assets/images/favicon.svg?react";
import Loading from "@/components/Loading";
import SideBar from "@/themes/Layout/side-bar";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Account } from "~dtos/dto/account-dto";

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
      data-background-hidden={topBarActive}
      className={clsx([
        "group relative min-h-screen",
        "before:h-92.5 before:bg-linear-to-b before:fixed before:top-0 before:block before:w-screen before:from-theme-1/90 before:to-theme-2 before:transition-[opacity,height] before:duration-300 before:ease-in-out before:content-[''] data-[background-hidden=true]:before:opacity-0",
        "after:h-92.5 after:bg-position-[center_-13rem] after:fixed after:top-0 after:block after:w-screen after:bg-texture-white after:bg-contain after:bg-fixed after:bg-no-repeat after:transition-[opacity,height] after:duration-300 after:ease-in-out after:content-[''] data-[background-hidden=true]:after:opacity-0",
      ])}
    >
      <div
        className={clsx([
          "side-menu group fixed inset-y-0 left-0 z-50 shadow-xl transition-[margin,padding] duration-300 xl:ml-0 xl:py-3.5 xl:pl-3.5 xl:shadow-none",
          "after:fixed after:inset-0 after:block after:bg-black/80 after:content-[''] after:xl:hidden",
          { "side-menu--collapsed": compactMenu },
          { "side-menu--on-hover": compactMenuOnHover },
          { "ml-0 after:block": activeMobileMenu },
          { "-ml-68.75 after:hidden": !activeMobileMenu },
        ])}
      >
        <div
          className={clsx([
            "ml-68.75 fixed z-50 size-10 items-center justify-center xl:hidden",
            { flex: activeMobileMenu },
            { hidden: !activeMobileMenu },
          ])}
        >
          <button
            type="button"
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

        <div className="h-16.25 xl:ml-68.75 group-[.side-menu--collapsed]:xl:ml-22.5 pointer-events-none fixed inset-x-0 top-0 mt-3.5 transition-[margin] duration-100">
          <div
            className={clsx([
              "top-bar group absolute inset-x-0 mx-5 h-full xl:left-3.5",
              "before:-mt-3.75 before:absolute before:inset-x-0 before:top-0 before:h-5 before:backdrop-blur-sm before:content-['']",
              topBarActive && "top-bar--active",
            ])}
          >
            <div
              className="
                box group-[.top-bar--active]:box group-[.top-bar--active]:bg-linear-to-r container flex size-full items-center border-transparent bg-transparent shadow-none transition-[padding,background-color,border-color]
                duration-300 ease-in-out group-[.top-bar--active]:from-theme-1 group-[.top-bar--active]:to-theme-2
                group-[.top-bar--active]:px-5"
            >
              {myAccount && (
                <div className="pointer-events-auto flex items-center gap-1 xl:hidden">
                  <button
                    type="button"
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
                    <Lucide icon="AlignJustify" className="size-4.5" />
                  </button>
                </div>
              )}

              <Breadcrumb
                light
                className="pointer-events-auto hidden flex-1 xl:block"
              >
                <Breadcrumb.Link to="/">{t("home")}</Breadcrumb.Link>
              </Breadcrumb>

              <div className="flex flex-1 items-center">
                <div className="ml-auto flex items-center gap-1" />
                <Menu className="pointer-events-auto ml-5">
                  <Menu.Button className="image-fit size-9 overflow-hidden rounded-full border-[3px] border-white/15 bg-white">
                    <Icon className="size-full" aria-label="D&D" role="img" />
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
          "mode pt-13.5 group relative z-10 pb-16 transition-[margin,width] duration-100 xl:pl-3.5",
          { "xl:ml-68.75": !compactMenu },
          { "xl:ml-22.75": compactMenu },
          { "mode--light": !topBarActive },
        ])}
      >
        <div className="mt-16 px-5">
          <div className="container">
            <Suspense fallback={<Loading />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
