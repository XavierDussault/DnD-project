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
          "side-menu__link w-full",
          { "side-menu__link--active": menu.active },
          { "side-menu__link--active-dropdown": menu.activeDropdown },
        ])}
        onClick={handleClick}
      >
        {menu.icon &&
          Object.prototype.hasOwnProperty.call(icons, menu.icon) && (
            <Lucide
              icon={menu.icon as keyof typeof icons}
              className="side-menu__link__icon"
            />
          )}

        <div className="side-menu__link__title">{menu.title}</div>

        {menu.badge && (
          <div className="side-menu__link__badge">{menu.badge}</div>
        )}

        {menu.subMenu && (
          <Lucide icon="ChevronDown" className="side-menu__link__chevron" />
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
