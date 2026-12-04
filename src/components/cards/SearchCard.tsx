import { Link } from "react-router-dom";
import type { Search } from "../../types/Search";
import noImg from "../../assets/no-img.webp";
import { useAppDispatch } from "../../app/hooks";
import { addToSearchHistory } from "../../features/SearchHistory/SearchHistorySlice";
import { ChevronRight, Star, TrendingUp } from "lucide-react";
import useSearch from "../../hooks/useSearch";

type SearchCardProps = {
  item: Search;
};

const getReleaseYear = (dateString?: string): string => {
  if (!dateString) return " ";
  return dateString.split("-")[0];
};

export default function SearchCard({ item }: SearchCardProps) {
  const dispatch = useAppDispatch();
  const { closeSearch } = useSearch();
  const title =
    item.media_type === "movie"
      ? item.title
      : item.media_type === "tv" || item.media_type === "person"
        ? item.name
        : "";
  const rowDate =
    item.media_type === "movie"
      ? item.release_date
      : item.media_type === "tv"
        ? item.first_air_date
        : "";
  const year = getReleaseYear(rowDate);
  const popularity =
    item.media_type === "person" ? item.popularity?.toFixed(1) || "N/A" : "";
  const voteAvg =
    item.media_type === "movie" || item.media_type === "tv"
      ? item.vote_average?.toFixed(1) || "N/A"
      : "";
  const imgPath =
    item.media_type === "movie" || item.media_type === "tv"
      ? item.poster_path
      : item.media_type === "person"
        ? item.profile_path
        : "";
  const poster = imgPath ? `https://image.tmdb.org/t/p/w300${imgPath}` : noImg;

  const typeForNavigate =
    item.media_type === "movie"
      ? "movies"
      : item.media_type === "tv"
        ? "tv-shows"
        : "person/popular";

  const handleCardClick = () => {
    dispatch(addToSearchHistory(title));
    closeSearch();
  };

  return (
    <Link
      to={`/${typeForNavigate}/details/${item.id}`}
      onClick={handleCardClick}
      className="group flex gap-1 p-2 border-b border-border cursor-pointer transition-all duration-200 bg-surface-high hover:bg-surface-container"
    >
      {/* Poster */}
      <div className="relative w-12 aspect-2/3 shrink-0 rounded-sm overflow-hidden select-none">
        <img
          src={poster}
          alt={
            item.media_type === "person"
              ? `${title} profile`
              : `${title} poster`
          }
          className="size-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 z-1 bg-black/30" />
      </div>

      {/* Content */}
      <div className="flex-1 space-y-1 p-1">
        {/* Title */}
        <h1 title={title} className="font-bold line-clamp-1">
          {title}
        </h1>

        {/* Media Type & Rate & popularity */}
        <div className="flex items-center gap-2 mt-2 text-xs">
          {/* Media Type */}
          <span className="text-[10px] font-semibold uppercase bg-accent/30 text-on-accent-container px-2 py-0.5 rounded">
            {item.media_type}
          </span>
          {/* Year */}
          <p className="text-muted-foreground">{year || "N/A"}</p>
          {/* Rate for movie and tv */}
          {voteAvg && (
            <div
              aria-label="Rate"
              className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400"
            >
              <Star size={12} fill="currentColor" aria-hidden="true" />
              <span>{voteAvg}</span>
            </div>
          )}
          {/* Popularity for person */}
          {popularity && (
            <div
              aria-label="Popularity"
              className="flex items-center gap-1 text-accent"
            >
              <TrendingUp size={12} fill="currentColor" />
              {popularity}
            </div>
          )}
        </div>
      </div>

      {/* icon */}
      <div className="self-center px-1 text-muted-foreground group-hover:text-accent">
        <ChevronRight size={18} />
      </div>
    </Link>
  );
}
