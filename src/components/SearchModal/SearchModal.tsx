import { ChevronRight, Search } from "lucide-react";
import useSearch from "../../hooks/useSearch";
import Backdrop from "../ui/Backdrop";
import React, { useEffect, useRef, useState } from "react";
import { useSearchMultiQuery } from "../../services/tmdbAPI";
import useDebounce from "../../hooks/useDebounce";
import { useAppDispatch } from "../../app/hooks";
import { addToSearchHistory } from "../../features/SearchHistory/searchHistorySlice";
import RecentSearch from "./RecentSearch";
import NoResults from "./NoResults";
import SearchCard from "../cards/SearchCard";
import { useLocation, useNavigate } from "react-router-dom";
import SkeletonSearchCard from "../loaders/SkeletonSearchCard";
import { motion } from "motion/react";
import { modalVariants, backdropVariants } from "../../animations/variants";

export default function SearchModal() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { isSearchOpen, closeSearch } = useSearch();
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery.trim(), 500);

  const { data, isLoading, isFetching, isError } = useSearchMultiQuery(
    { query: debouncedQuery },
    { skip: !isSearchOpen || debouncedQuery.length < 1 },
  );

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    dispatch(addToSearchHistory(query));
    closeSearch();
    navigate(`/search/${encodeURIComponent(query)}`);
  };
  const handleViewAllClick = () => {
    dispatch(addToSearchHistory(searchQuery.trim()));
    closeSearch();
    navigate(`/search/${encodeURIComponent(searchQuery.trim())}`);
  };
  const handleRecentItemClick = (item: string) => {
    setSearchQuery(item);
    inputRef.current?.focus();
  };

  useEffect(() => {
    closeSearch();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchQuery("");
  }, [pathname, closeSearch]);

  if (!isSearchOpen) return null;

  return (
    <>
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed z-51 left-1/2 top-25 -translate-x-1/2 w-189.5 max-w-[90%] rounded-lg bg-surface-muted divide-y divide-border"
      >
        {/* Header */}
        <form
          onSubmit={handleSubmit}
          className="h-16 px-4 flex items-center gap-2"
        >
          {/* icon */}
          <Search size={16} className="text-muted-foreground" />

          {/* Input */}
          <input
            type="search"
            ref={inputRef}
            value={searchQuery}
            autoFocus
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search movies, TV shows, people..."
            className="flex-1 h-full outline-none"
          />

          {/* esc Btn */}
          <button
            type="button"
            onClick={closeSearch}
            className="text-sm text-muted-foreground border border-border py-0.5 px-1 rounded-md cursor-pointer"
          >
            esc
          </button>
        </form>

        {/* Results */}
        <div className="relative min-h-22 max-h-110 overflow-auto scrollbar-thin">
          {(isLoading || isFetching) && (
            <>
              <SkeletonSearchCard />
              <SkeletonSearchCard />
              <SkeletonSearchCard />
              <SkeletonSearchCard />
              <SkeletonSearchCard />
            </>
          )}

          {isError && <NoResults message="Something went wrong." />}

          {/* Recent History */}
          {searchQuery.trim().length < 1 ? (
            <RecentSearch
              onItemClick={(item: string) => handleRecentItemClick(item)}
            />
          ) : (
            <>
              {/* search results */}
              {!isFetching &&
                data?.results
                  .slice(0, 10)
                  .map((item) => (
                    <SearchCard
                      key={`${item.media_type}-${item.id}`}
                      item={item}
                    />
                  ))}
              {/* no data found */}
              {debouncedQuery.length > 1 &&
                !isFetching &&
                data?.results.length === 0 && (
                  <NoResults message={`No results for "${searchQuery}"`} />
                )}
            </>
          )}
        </div>
        {/* show all resulst btn */}
        {searchQuery.trim().length > 0 &&
          !isFetching &&
          data?.results?.length !== 0 && (
            <button
              onClick={handleViewAllClick}
              className="flex items-center justify-between w-full p-2 cursor-pointer transition-all duration-200 text-accent bg-surface hover:bg-surface-container"
            >
              <span className="flex items-center gap-2 text-sm">
                <Search size={16} className="shrink-0" />
                View all results for "{debouncedQuery}"
              </span>
              <ChevronRight size={18} className="shrink-0" />
            </button>
          )}

        {/* Footer */}
        <div className="px-6 py-4">
          <p className="text-sm text-right text-muted-foreground">
            Search within <span className="font-bold">TMDB API</span>
          </p>
        </div>
      </motion.div>
      <Backdrop
        variants={backdropVariants}
        isShown={isSearchOpen}
        zIndex={50}
        onClick={closeSearch}
      />
    </>
  );
}
