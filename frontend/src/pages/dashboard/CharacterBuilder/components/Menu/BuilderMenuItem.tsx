import clsx from "clsx";
import { Link } from "react-router-dom";
import {
  BuilderPageRoutes,
  getBuilderMenuRoutes,
} from "./utils/builder-menu-routes";

interface MenuItemProps {
  readonly route: BuilderPageRoutes;
  readonly index: number;
  readonly isHelpActive: boolean;
  readonly page?: string;
}

function BuilderMenuItem({
  route,
  index,
  isHelpActive,
  page = undefined,
}: MenuItemProps) {
  const menuRoutes = getBuilderMenuRoutes("en");
  const routeIndex =
    menuRoutes.findIndex((menuRoute) => menuRoute.tabName === route.tabName) +
    1;

  const stepNumber = `${index}. `;
  const isFirst = routeIndex === 1;
  const isLast = routeIndex === menuRoutes.length;
  const isFirstOrLast = isFirst || isLast;
  const isRoute = !!route.tabName;

  return (
    isRoute && (
      <div
        className="flex justify-center text-center md:px-[5px] md:py-0"
        key={isHelpActive ? route.help : route.form}
      >
        <Link
          to={isHelpActive ? route.help : route.form}
          className={clsx([
            "relative px-[5px] pb-2.5 pt-5 font-roboto-condensed text-xs uppercase text-white after:mt-1 after:block after:border-b-[3px] after:border-transparent after:content-[''] visited:text-white md:text-sm md:font-bold [&.active]:after:border-[#1c9aef]",
            "[&.first]:before:right-full [&.first]:before:bg-settings [&.icon]:before:absolute [&.icon]:before:mt-0.5 [&.icon]:before:size-3 [&.icon]:before:bg-[length:12px] [&.icon]:before:content-[''] [&.icon]:before:md:mt-1",
            "[&.last]:before:left-full [&.last]:before:mt-1 [&.last]:before:size-0 [&.last]:before:border-y-[5px] [&.last]:before:border-l-[5px] [&.last]:before:border-y-transparent [&.last]:before:border-l-white",
            {
              active: page === route.form || page === route.help,
              icon: isFirstOrLast,
              first: isFirst,
              last: isLast,
            },
          ])}
        >
          {!isFirstOrLast && stepNumber}
          {route.tabName}
        </Link>
      </div>
    )
  );
}

export default BuilderMenuItem;
