import { Transition } from "react-transition-group";
import clsx from "clsx";
import Lucide, { icons } from "@/components/Base/Lucide";
import { linkTo, enter, leave, FormattedMenu } from "./side-menu";
import { useNavigate } from "react-router-dom";
import { MenuGroup } from "@/stores/sideMenuSlice";

interface SideMenuItemProps {
  readonly menu: FormattedMenu;
  readonly formattedMenuGroups: MenuGroup[];
  readonly setFormattedMenuGroups: (groups: MenuGroup[]) => void;
}

export function SideMenuItem({
  menu,
  formattedMenuGroups,
  setFormattedMenuGroups,
}: SideMenuItemProps) {
  const navigate = useNavigate();

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    linkTo(menu, navigate);
    setFormattedMenuGroups([...formattedMenuGroups]);
  };

  return (
    <li className="w-full">
      <button
        className={clsx([
          "group mb-1 flex w-full items-center gap-3 overflow-hidden rounded-[0.6rem] border px-3.5 py-3 text-sm text-slate-500 transition-all duration-200 ease-in",
          "hover:border-slate-200 hover:bg-white/80 hover:shadow-[0_2px_3px_#0000000b]",
          menu.active ? "border-slate-200" : "border-transparent",
          menu.active && "bg-white/80 font-medium text-theme-1 shadow-[0_2px_3px_#0000000b]",
          menu.activeDropdown && "mb-1.5",
        ])}
        onClick={handleClick}
      >
        {menu.icon &&
          Object.prototype.hasOwnProperty.call(icons, menu.icon) && (
            <Lucide
              icon={menu.icon as keyof typeof icons}
              size={20}
              strokeWidth={2.5}
              className={clsx([
                "flex-none fill-theme-1/10 stroke-current opacity-80",
                menu.active ? "text-theme-1" : "text-theme-1/70",
              ])}
            />
          )}

        <div
          className={clsx([
            "ml-0 truncate transition-opacity duration-300 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100 group-[.side-menu--collapsed]:xl:opacity-0",
            menu.active ? "text-theme-1" : "text-slate-600",
          ])}
        >
          {menu.title}
        </div>

        {menu.badge && (
          <div className="h-4.75 min-w-4.5 ml-2.5 flex items-center justify-center rounded-full bg-theme-1/15 px-2 text-xs font-medium transition-opacity duration-300 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100 group-[.side-menu--collapsed]:xl:opacity-0">
            {menu.badge}
          </div>
        )}

        {menu.subMenu && (
          <Lucide
            icon="ChevronDown"
            className="ml-auto transition-opacity duration-300 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100 group-[.side-menu--collapsed]:xl:opacity-0"
          />
        )}
      </button>

      {menu.subMenu && (
        <Transition
          in={menu.activeDropdown}
          onEnter={enter}
          onExit={leave}
          timeout={300}
        >
          <ul
            className={clsx([
              "mb-2 rounded-[0.6rem] border border-slate-200 bg-white py-1 [&_>li>button]:mb-0 [&_ul]:-mx-px [&_ul]:border [&_ul]:border-slate-200/80 [&_ul]:shadow-none",
              { block: menu.activeDropdown },
              { hidden: !menu.activeDropdown },
            ])}
          >
            {menu.subMenu.map((sub) => (
              <SideMenuItem
                key={sub.title}
                menu={sub}
                formattedMenuGroups={formattedMenuGroups}
                setFormattedMenuGroups={setFormattedMenuGroups}
              />
            ))}
          </ul>
        </Transition>
      )}
    </li>
  );
}
