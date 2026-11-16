import { NavLink } from "react-router-dom";
import type { NavLinkType } from "../../types/navbar";

type SideNavListProps = {
  category: string;
  listItems: NavLinkType[];
};

export default function SideNavList({
  category,
  listItems,
}: SideNavListProps) {
  return (
    <div className="mb-6 select-none">
      <h3 className="uppercase px-4 text-[10px] text-muted-foreground/50 font-bold tracking-wide">
        {category}
      </h3>
      <ul className="flex flex-col mt-2">
        {listItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-2 py-4 px-7 text-xs font-medium text-muted-foreground border-l-3 transition-colors duration-200 ease-in-out hover:bg-linear-to-r hover:from-primary-container/50 ${
                  isActive
                    ? "bg-linear-to-r from-primary-container/70 border-l-primary"
                    : "border-l-transparent"
                }`
              }
            >
              {item?.icon}
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
