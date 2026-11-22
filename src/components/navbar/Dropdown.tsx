import { ChevronDown, ChevronUp } from "lucide-react";
import type { DropdownProps } from "../../types/dropdown";
import { NavLink, useLocation } from "react-router-dom";
import useOpen from "../../hooks/useOpen";
import { useEffect } from "react";

export default function Dropdown({ title, list }: DropdownProps) {
  const { pathname } = useLocation();
  const { isOpen, handleClick, handleOpen, handleClose } = useOpen();

  useEffect(() => {
    handleClose();
  }, [pathname]);

  return (
    <div
      className="size-full flex items-center"
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
    >
      <div
        className="flex items-center gap-0.5 size-full relative"
        onClick={handleClick}
      >
        {title}
        {isOpen ? <ChevronUp /> : <ChevronDown />}
      </div>

      {/* Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full flex flex-col gap-2 bg-surface border border-border rounded-b-md px-2 py-3 text-sm text-foreground">
          {list.map((item) => (
            <NavLink
              to={item.path}
              key={item.path}
              className={({ isActive }: { isActive: boolean }) =>
                `p-1 rounded-md
                hover:bg-surface-high hover:text-primary
                ${isActive ? "bg-surface-high text-primary" : ""}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
