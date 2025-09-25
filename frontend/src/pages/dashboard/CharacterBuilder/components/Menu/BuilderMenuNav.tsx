import { Link, useLocation, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  BuilderPageRoutes,
  getBuilderMenuRoutes,
} from "./utils/builder-menu-routes";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import BuilderMenuItem from "./BuilderMenuItem";
import BottomNav from "./BottomNav";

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

  const { pathname } = useLocation();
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
    const screenWidth = window.screen.width;
    if (screenWidth < 748) {
      setMenuItems([{}, ...menuRoutes, {}] as BuilderPageRoutes[]);
    } else {
      setMenuItems(menuRoutes);
    }
  }, [window.screen.width]);

  return (
    <div className="fixed inset-x-0 top-[79px] z-[11] ml-auto flex w-full justify-center gap-x-1.5 bg-[#333333] md:relative md:top-0 md:z-[2] md:mb-5 md:bg-transparent md:px-2.5 md:py-0">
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
            "size-[30px] bg-help-disabled bg-cover bg-no-repeat",
            "[&.help]:bg-help",
            { help: isHelpActive },
          ])}
        />
      </div>
      <div className="relative mx-2.5 my-0 hidden justify-center md:flex">
        {menuRoutes.map((route, index) => (
          <BuilderMenuItem
            key={route.form}
            route={route}
            index={index}
            isHelpActive={isHelpActive}
            page={page}
          />
        ))}
      </div>

      <div className="relative overflow-hidden mx-12 md:hidden" ref={emblaRef}>
        <div className="flex w-full">
          {menuItems.map((route, index) => (
            <div key={route.form} className="min-w-0 flex-[0_0_33%]">
              <BuilderMenuItem
                route={route}
                index={index}
                isHelpActive={false}
                page={page}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l from-[#222222] to-transparent px-1.5 md:static md:left-full md:right-auto md:bg-none md:p-0 md:px-2.5">
        {canNavigateToSheet ? (
          <Link
            className="size-[30px] bg-sheet bg-cover bg-no-repeat visited:text-white"
            to={`/characters/${character?.id}`}
          />
        ) : (
          <div
            className="size-[30px] bg-sheet bg-cover bg-no-repeat opacity-40"
            aria-disabled="true"
          />
        )}
      </div>

      <BottomNav navButtonText={navButtonText} />
    </div>
  );
}

export default BuilderMenuNav;
