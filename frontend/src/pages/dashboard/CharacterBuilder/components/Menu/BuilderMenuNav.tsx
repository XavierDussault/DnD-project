import SheetIcon from "@/assets/icons/sheet.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Character } from "~dtos/dto/character-dto";
import BottomNav from "./BottomNav";
import BuilderMenuItem from "./BuilderMenuItem";
import {
  BuilderPageRoutes,
  getBuilderMenuRoutes,
} from "./utils/builder-menu-routes";

interface Props {
  readonly page?: string;
  readonly character?: Character;
  readonly navButtonText: { previous: string; next: string };
}

function BuilderMenuNav({
  page = undefined,
  character = undefined,
  navButtonText,
}: Props) {
  const { i18n } = useTranslation("characterBuilder");
  const lang = i18n.language;

  const { pathname } = useLocation();
  const { isSmallSize } = useScreenSize();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });
  const [menuItems, setMenuItems] = useState<BuilderPageRoutes[]>([]);

  const isHelpActive = pathname.includes("-help");
  const menuRoutes = getBuilderMenuRoutes(i18n.language);
  const navigate = useNavigate();

  const handleNavigation = () => {
    const location = isHelpActive
      ? pathname.replace("help", "manage")
      : pathname.replace("manage", "help");
    navigate(location);
  };

  const canNavigateToSheet =
    character?.classes.length &&
    character?.species &&
    character?.choices.abilityScores.length &&
    Object.values(character?.abilityScores).every(
      (abilityScore) => abilityScore.baseScore,
    );

  useEffect(() => {
    if (!emblaApi) {
      return;
    }
    const currentIndex = menuRoutes.findIndex((r) => r.form === page);
    if (currentIndex >= 0) {
      emblaApi.scrollTo(currentIndex);
    }
  }, [emblaApi, menuRoutes, page]);

  useEffect(() => {
    if (isSmallSize) {
      setMenuItems([{}, ...menuRoutes, {}] as BuilderPageRoutes[]);
    } else {
      setMenuItems(menuRoutes);
    }
  }, [isSmallSize]);

  return (
    <div className="top-19.75 z-11 md:z-2 fixed inset-x-0 ml-auto flex w-full justify-center gap-x-1.5 bg-[#333333] md:relative md:top-0 md:mb-5 md:bg-transparent md:px-2.5 md:py-0">
      <div
        className={clsx([
          "absolute inset-y-0 left-0 flex cursor-pointer items-center p-1.5 md:static md:left-auto md:right-full md:p-0 md:px-2.5",
        ])}
        onClick={handleNavigation}
        role="link"
        tabIndex={0}
        aria-label={page ?? ""}
        onKeyDown={(e) => handleKeyboardEvent(e, handleNavigation)}
      >
        <div
          className={clsx([
            "size-7.5 bg-cover bg-no-repeat",
            isHelpActive ? "bg-help" : "bg-help-disabled",
          ])}
        />
      </div>
      <div className="relative mx-2.5 my-0 hidden justify-center align-middle md:flex">
        {menuItems.map((route) => (
          <BuilderMenuItem
            key={route.form}
            route={route}
            isHelpActive={isHelpActive}
            page={page}
            lang={lang}
          />
        ))}
      </div>

      <div className="relative mx-12 overflow-hidden md:hidden" ref={emblaRef}>
        <div className="flex w-full">
          {menuItems.map((route) => (
            <div key={route.form} className="min-w-0 flex-[0_0_33%]">
              <BuilderMenuItem
                route={route}
                isHelpActive={false}
                page={page}
                lang={lang}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-linear-to-l absolute inset-y-0 right-0 z-10 flex items-center from-[#222222] to-transparent px-1.5 md:static md:left-full md:right-auto md:bg-none md:p-0 md:px-2.5">
        {canNavigateToSheet ? (
          <Link
            className="size-7.5 inline-flex items-center justify-center fill-white"
            to={`/characters/${character?.id}`}
          >
            <SheetIcon className="size-7.5" aria-hidden="true" />
          </Link>
        ) : (
          <div
            className="size-7.5 inline-flex items-center justify-center fill-[#AAAAAA] opacity-40"
            aria-disabled="true"
          >
            <SheetIcon className="size-7.5" aria-hidden="true" />
          </div>
        )}
      </div>

      <BottomNav navButtonText={navButtonText} />
    </div>
  );
}

export default BuilderMenuNav;
