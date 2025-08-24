import { Link, useLocation, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { getBuilderMenuRoutes } from "./utils/builder-menu-routes";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";

interface Props {
  readonly page: string | null;
  readonly character?: Character;
}

function BuilderMenuNav({ page, character = undefined }: Props) {
  const { i18n } = useTranslation("characterBuilder");

  const { pathname } = useLocation();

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

  return (
    <div className="fixed inset-x-0 top-[79px] z-[11] ml-auto flex w-full justify-center gap-x-1.5 bg-[#333333] md:relative md:top-0 md:z-[2] md:mb-5 md:bg-transparent md:px-2.5 md:py-0">
      <div
        className={clsx([
          "inset-y-0 left-0 flex cursor-pointer items-center md:left-auto md:right-full md:p-0",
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

      {/* TODO Layout changes in mobile */}
      <div className=" mx-2.5 my-0 flex justify-center">
        {menuRoutes.map((route, index) => {
          const stepNumber = `${index}. `;
          const isFirst = index === 0;
          const isLast = index === menuRoutes.length - 1;
          const isFirstOrLast = isFirst || isLast;
          return (
            <div
              className="flex justify-center md:px-[5px] md:py-0"
              key={isHelpActive ? route.help : route.form}
            >
              <Link
                to={`${isHelpActive ? route.help : route.form}`}
                className={clsx([
                  "relative px-[5px] pb-2.5 pt-5 font-roboto-condensed text-xs uppercase text-white after:mt-1 after:block after:border-b-[3px] after:border-transparent after:content-[''] visited:text-white md:text-sm md:font-bold [&.active]:after:border-[#1c9aef]",
                  "[&.first]:before:right-full [&.first]:before:bg-settings [&.icon]:before:absolute [&.icon]:before:mt-0.5 [&.icon]:before:block [&.icon]:before:size-3 [&.icon]:before:bg-[length:12px] [&.icon]:before:content-[''] [&.icon]:before:md:mt-1",
                  "[&.last]:before:left-full [&.last]:before:mt-1 [&.last]:before:size-0 [&.last]:before:border-y-[5px] [&.last]:before:border-l-[5px] [&.last]:before:border-y-transparent [&.last]:before:border-l-white",
                  {
                    active: page === route.form || page === route.help,
                  },
                  { icon: isFirstOrLast },
                  { first: isFirst },
                  { last: isLast },
                ])}
              >
                {!isFirstOrLast && stepNumber}
                {route.tabName}
              </Link>
            </div>
          );
        })}
      </div>
      <div className="inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l from-[#222222] to-transparent px-2.5 md:left-full md:right-auto md:bg-none md:p-0">
        {canNavigateToSheet ? (
          <Link
            className="size-[30px] bg-sheet bg-cover bg-no-repeat visited:text-white"
            to={`/characters/${character?.id}`}
          />
        ) : (
          <div
            className="size-[30px] bg-sheet bg-cover bg-no-repeat opacity-40"
            aria-disabled="true"
            title="Complétez votre personnage avant d’accéder à la fiche"
          />
        )}
      </div>
    </div>
  );
}

export default BuilderMenuNav;
