import DesktopNav from "./DesktopNav";
import {
  CalendarDays,
  CirclePlay,
  Clapperboard,
  Flame,
  Heart,
  House,
  Play,
  RotateCcwClock,
  Star,
  TextAlignJustify,
  Tv,
  UsersRound,
} from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import useOpen from "../../hooks/useOpen";
import ProfilePopup from "../profile/ProfilePopup";
import ProfileAvatar from "../profile/ProfileAvatar";
import { useEffect, useState } from "react";
import SearchBtn from "./SearchBtn";
import SideNav from "./SideNav";
import Logo from "../ui/Logo";
import type { TypesOfMovies } from "../../types/movie";
import type { TypesOfTvShows } from "../../types/tvShow";
import { useLocation } from "react-router-dom";

type MoviesPathsType = {
  nowPlaying: TypesOfMovies;
  popular: TypesOfMovies;
  topRated: TypesOfMovies;
  upcoming: TypesOfMovies;
};
type TvPathsType = {
  airingToday: TypesOfTvShows;
  onTheAir: TypesOfTvShows;
  popular: TypesOfTvShows;
  topRated: TypesOfTvShows;
};

const moviesPaths: MoviesPathsType = {
  nowPlaying: "now_playing",
  popular: "popular",
  topRated: "top_rated",
  upcoming: "upcoming",
};
const tvShowsPaths: TvPathsType = {
  airingToday: "airing_today",
  onTheAir: "on_the_air",
  popular: "popular",
  topRated: "top_rated",
};

const discoverList = [
  { name: "Home", path: "/", icon: <House size={16} /> },
  {
    name: "Trending",
    path: "/trending",
    icon: <Flame size={16} />,
  },
];
const moviesList = [
  {
    name: "Now Playing",
    path: `/movies/${moviesPaths.nowPlaying}`,
    icon: <Play size={16} />,
  },
  {
    name: "Popular",
    path: `/movies/${moviesPaths.popular}`,
    icon: <Clapperboard size={16} />,
  },
  {
    name: "Top Rated",
    path: `/movies/${moviesPaths.topRated}`,
    icon: <Star size={16} />,
  },
  {
    name: "Upcoming",
    path: `/movies/${moviesPaths.upcoming}`,
    icon: <CalendarDays size={16} />,
  },
];
const tvShowsList = [
  {
    name: "Airing Today",
    path: `/tv-shows/${tvShowsPaths.airingToday}`,
    icon: <CirclePlay size={16} />,
  },
  {
    name: "On The Air",
    path: `/tv-shows/${tvShowsPaths.onTheAir}`,
    icon: <Tv size={16} />,
  },
  {
    name: "Popular",
    path: `/tv-shows/${tvShowsPaths.popular}`,
    icon: <Clapperboard size={16} />,
  },
  {
    name: "Top Rated",
    path: `/tv-shows/${tvShowsPaths.topRated}`,
    icon: <Star size={16} />,
  },
];
const othersList = [
  {
    name: "People",
    path: "/person/popular",
    icon: <UsersRound size={16} />,
  },
  {
    name: "Watchlist",
    path: "/watchlist",
    icon: <Heart size={16} />,
  },
  {
    name: "History",
    path: "/history",
    icon: <RotateCcwClock size={16} />,
  },
];

const navList = [
  { category: "Discover", listItems: discoverList },
  { category: "Movies", listItems: moviesList },
  { category: "TV Shows", listItems: tvShowsList },
  { category: "Others", listItems: othersList },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { isOpen, handleClick, handleOpen, handleClose } = useOpen();
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const handleSideMenuOpen = () => setIsSideMenuOpen(true);
  const handleSideMenuClose = () => setIsSideMenuOpen(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleSideMenuClose();
  }, [pathname]);

  return (
    <div className="container mx-auto px-5 h-full flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        {/* Burger Icon [Mobile] */}
        <div
          onClick={handleSideMenuOpen}
          className="space-y-1 p-3 pl-0 text-muted-foreground cursor-pointer group"
          aria-label="Side Menu Icon"
        >
          <TextAlignJustify size={30} strokeWidth={3} />
        </div>

        {/* Barnd Logo */}
        <Logo />
      </div>

      {/* Side Navigation */}
      <SideNav
        navList={navList}
        isMenuOpen={isSideMenuOpen}
        closeMenu={handleSideMenuClose}
      />

      {/* Desktop Navigation */}
      <DesktopNav moviesList={moviesList} tvShowsList={tvShowsList} />

      {/* Search & ThemeToggle & Profile */}
      <div className="flex items-center relative h-full">
        {/* Search */}
        <SearchBtn />

        {/* Theme Toggle */}
        <div className="size-11 text-muted-foreground cursor-pointer transition-all duration-300 hover:text-accent">
          <ThemeToggle />
        </div>

        {/* Profile */}
        <div
          className="hidden h-full md:flex md:flex-row-reverse md:items-center md:gap-4"
          onMouseEnter={handleOpen}
          onMouseLeave={handleClose}
        >
          {/* Avatar */}
          <ProfileAvatar onClick={handleClick} />
          {/* Profile Popup */}
          {isOpen && (
            <div className="absolute top-full right-0 w-full bg-surface border border-border rounded-b-md px-2 py-3 text-sm text-foreground">
              <ProfilePopup />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
