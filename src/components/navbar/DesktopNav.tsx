import { NavLink, useLocation } from "react-router-dom";
import Dropdown from "./Dropdown";
import type { NavLinkType } from "../../types/navbar";
import { Flame } from "lucide-react";
import { useEffect, useState } from "react";

type DesktopNavProps = {
  moviesList: NavLinkType[];
  tvShowsList: NavLinkType[];
};

export default function DesktopNav({
  moviesList,
  tvShowsList,
}: DesktopNavProps) {
  const { pathname } = useLocation();
  const [isInTop, setIsInTop] = useState(true);
  const isMoviesActive = pathname.startsWith("/movies");
  const isTvShowsActive = pathname.startsWith("/tv-shows");

  const navItemStyle =
    "h-full flex items-center px-4 cursor-pointer select-none relative after:absolute after:top-full after:left-0 after:w-0 after:h-0.5 after:bg-primary after:content-[''] after:transition-all after:duration-300 before:absolute before:bottom-0 before:left-0 before:w-full before:h-0 before:bg-primary-container/20 before:content-[''] before:transition-all before:duration-300 hover:text-primary hover:after:w-full";
  const activeStyle = `${isInTop ? "text-primary" : "text-primary after:w-full before:h-full"}`;

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `${navItemStyle}
     ${isActive && activeStyle}`;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= 10) {
        setIsInTop(true);
      } else {
        setIsInTop(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="hidden lg:flex lg:items-center h-full font-semibold">
      <NavLink to="/" className={linkStyle}>
        Home
      </NavLink>
      <div className={`${navItemStyle} ${isMoviesActive && activeStyle}`}>
        <Dropdown title="Movies" list={moviesList} />
      </div>
      <div className={`${navItemStyle} ${isTvShowsActive && activeStyle}`}>
        <Dropdown title="TV Shows" list={tvShowsList} />
      </div>
      <NavLink to="/trending" className={linkStyle}>
        <span className="mr-1">Trending</span>
        <Flame size={18} className="text-accent" />
      </NavLink>
    </nav>
  );
}
