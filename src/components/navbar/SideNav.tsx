import { ChevronLeft } from "lucide-react";
import Backdrop from "../ui/Backdrop";
import Logo from "../ui/Logo";
import SideNavList from "./SideNavList";
import ProfilePopup from "../profile/ProfilePopup";
import type { NavLinkType } from "../../types/navbar";

type SideNavProps = {
  isMenuOpen: boolean;
  closeMenu: () => void;
  navList: { category: string; listItems: NavLinkType[] }[];
};

export default function SideNav({
  isMenuOpen,
  closeMenu,
  navList,
}: SideNavProps) {
  return (
    <aside>
      <div
        className={`fixed top-0 inset-0 h-dvh w-70 z-51 bg-surface text-foreground transition-all duration-300 ease-in-out ${isMenuOpen ? "translate-x-0 opacity-100 visible" : "-translate-x-full opacity-0 invisible"}`}
      >
        <div>
          {/* Top */}
          <div className="relative flex items-center justify-between border-b p-4 mb-6 border-b-border">
            {/* Brand Logo */}
            <Logo />

            {/* Close Icon */}
            <div
              onClick={closeMenu}
              className="text-accent bg-surface p-0.5 border border-border-strong rounded-full absolute -right-3 cursor-pointer"
            >
              <ChevronLeft size={22} strokeWidth={3} />
            </div>
          </div>

          {/* Navigations */}
          <nav className="h-[calc(100dvh-220px)] overflow-y-auto scrollbar-none">
            {navList.map((list) => (
              <SideNavList
                key={list.category}
                category={list.category}
                listItems={list.listItems}
              />
            ))}
          </nav>
        </div>

        {/* Profile */}
        <div className="bg-primary-container/50 text-sm w-full p-2 rounded-t-lg fixed bottom-0">
          <ProfilePopup />
        </div>
      </div>

      {/* Backdrop Overlay */}
      <Backdrop isShown={isMenuOpen} onClick={closeMenu} />
    </aside>
  );
}
