import { useLocation } from "react-router-dom";
import Logo from "../ui/Logo";
import TopFooter from "./TopFooter";
import Social from "./Social";
import LinksList from "./LinksList";

export default function Footer() {
  const { pathname } = useLocation();
  const thisYear = new Date().getFullYear();
  return (
    <div className="container mx-auto px-5 py-10">
      {/* Top Footer */}
      {pathname === "/" && <TopFooter />}

      {/* Main Footer */}
      <div className="font-fuzzy">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Brand */}
          <div className="space-y-2">
            {/* Logo */}
            <Logo />
            {/* Description */}
            <p className="w-full max-w-110 text-sm text-muted-foreground">
              Your Next Movie Awaits Search, explore, and discover the perfect
              movie for your next watch.
            </p>
            {/* Social in large screen */}
            <Social className="hidden md:flex md:items-center md:gap-2 md:pt-3" />
          </div>
          {/* Explore */}
          <LinksList
            title="Explore"
            items={[
              { name: "Movies", path: "/movies" },
              { name: "Tv Shows", path: "/tv-shows" },
              { name: "Trending", path: "/trending" },
              { name: "People", path: "/person/popular" },
            ]}
          />
          {/* Discover */}
          <LinksList
            title="Discover"
            items={[
              { name: "Popular", path: "/movies/popular" },
              { name: "Top Rated", path: "/movies/top_rated" },
              { name: "On The Air", path: "/tv-shows/on_the_air" },
              { name: "Upconing", path: "/movies/upcoming" },
            ]}
          />

          {/* Social in mobile */}
          <Social className="md:hidden flex items-center gap-2" />
        </div>

        {/* Copyright */}
        <div className="pt-8 mt-10 border-t border-t-border font-Sora text-[13px] text-muted-foreground">
          <p>
            &copy; {thisYear}{" "}
            <span className="font-fuzzy font-semibold">CemaWay</span>. All
            rights reserved. Powered by TMDB API.
          </p>
        </div>
        {/* © 2025 MovieLink. All rights reserved. Powered by TMDB API. */}
      </div>
    </div>
  );
}
