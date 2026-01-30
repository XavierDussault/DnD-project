import clsx from "clsx";
import { Link } from "react-router-dom";
import {
  BuilderPageRoutes,
  getBuilderMenuRoutes,
} from "./utils/builder-menu-routes";

interface MenuItemProps {
  readonly route: BuilderPageRoutes;
  readonly isHelpActive: boolean;
  readonly page?: string;
}

function BuilderMenuItem({
  route,
  isHelpActive,
  page = undefined,
}: MenuItemProps) {
  const menuRoutes = getBuilderMenuRoutes("en");
  const routeIndex = menuRoutes.findIndex(
    (menuRoute) => menuRoute.tabName === route.tabName,
  );

  const stepNumber = `${routeIndex}. `;
  const isFirst = routeIndex === 0;
  const isLast = routeIndex === menuRoutes.length - 1;
  const isFirstOrLast = isFirst || isLast;
  const isRoute = !!route.tabName;

  return (
    isRoute && (
      <div
        className="md:px-1.25 flex justify-center text-center align-middle md:py-0"
        key={isHelpActive ? route.help : route.form}
      >
        <Link
          to={isHelpActive ? route.help : route.form}
          data-active={page === route.form || page === route.help}
          data-icon={isFirstOrLast}
          data-first={isFirst}
          data-last={isLast}
          className={clsx([
            "px-1.25 relative pb-2.5 pt-5 font-roboto-condensed text-xs uppercase text-white after:mt-1 after:block after:border-b-[3px] after:border-transparent after:content-[''] visited:text-white data-[active=true]:after:border-[#1c9aef] md:text-sm md:font-bold",
            "data-[icon=true]:before:bg-size-[12px] data-[icon=true]:before:absolute data-[first=true]:before:right-full data-[icon=true]:before:mt-0.5 data-[icon=true]:before:block data-[icon=true]:before:size-3 data-[first=true]:before:bg-settings data-[icon=true]:before:content-[''] data-[icon=true]:before:md:mt-1",
            "data-[last=true]:before:left-full data-[last=true]:before:mt-1 data-[last=true]:before:block data-[last=true]:before:size-0 data-[last=true]:before:border-y-[5px] data-[last=true]:before:border-l-[5px] data-[last=true]:before:border-y-transparent data-[last=true]:before:border-l-white data-[last=true]:before:content-['']",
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
