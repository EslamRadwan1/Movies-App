import { ChevronLeft, Flame, Heart, House, UsersRound } from "lucide-react";
import type { NavLinkType } from "../../types/navbar";
import Backdrop from "../Backdrop";
import Logo from "../Logo";
import SideNavList from "./SideNavList";
import ProfilePopup from "../profile/ProfilePopup";

type MobileNavProps = {
  isMenuOpen: boolean;
  closeMenu: () => void;
  moviesList: NavLinkType[];
  tvShowsList: NavLinkType[];
};

export default function MobileNav({
  isMenuOpen,
  closeMenu,
  moviesList,
  tvShowsList,
}: MobileNavProps) {
  return (
    <aside>
      <div
        className={`fixed top-0 inset-0 h-dvh w-70 z-50 bg-surface text-foreground transition-all duration-300 ease-in-out ${isMenuOpen ? "translate-x-0 opacity-100 visible" : "-translate-x-full opacity-0 invisible"}`}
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
            <SideNavList
              category="Discover"
              listItems={[
                { name: "Home", path: "/", icon: <House size={16} /> },
                {
                  name: "Trending",
                  path: "/trending",
                  icon: <Flame size={16} />,
                },
              ]}
            />
            <SideNavList category="Movies" listItems={moviesList} />
            <SideNavList category="TV Shows" listItems={tvShowsList} />
            <SideNavList
              category="Others"
              listItems={[
                {
                  name: "People",
                  path: "/person/popular",
                  icon: <UsersRound size={16} />,
                },
                {
                  name: "Favorites",
                  path: "/wishlist",
                  icon: <Heart size={16} />,
                },
              ]}
            />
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
