import { Eye, Heart, Play, Star } from "lucide-react";
import type { Movie } from "../../types/movie";
import type { TvShow } from "../../types/tvShow";
import noImg from "../../assets/no-img.webp";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import type { Variants } from "motion/react";
import { motion } from "motion/react";

type MovieCardProps = {
  item: Movie | TvShow;
  media_type?: "movie" | "tv";
  variants?: Variants;
};

const getReleaseYear = (dateString?: string): string => {
  if (!dateString) return " ";
  return dateString.split("-")[0];
};

export default function MovieCard({
  item,
  media_type,
  variants,
}: MovieCardProps) {
  const title =
    (item.media_type || media_type) === "movie"
      ? (item as Movie).title
      : (item as TvShow).name;
  const rowDate =
    (item.media_type || media_type) === "movie"
      ? (item as Movie).release_date
      : (item as TvShow).first_air_date;
  const year = getReleaseYear(rowDate);
  const poster = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : noImg;

  const typeForNavigate =
    (item.media_type || media_type) === "movie" ? "movies" : "tv-shows";

  const watchlistItems = useAppSelector((state) => state.watchlist);
  const isInWatchlist = watchlistItems.some(
    (watchlistItem) => watchlistItem.id === item.id,
  );
  const historyItems = useAppSelector((state) => state.history);
  const isInHistory = historyItems.some(
    (historyItem) =>
      historyItem.id === item.id &&
      historyItem.media_type === (item.media_type || media_type),
  );

  return (
    <motion.article
      variants={variants}
      className="group rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:drop-shadow-md select-none"
    >
      <Link to={`/${typeForNavigate}/details/${item.id}`}>
        {/* Poster */}
        <div className="relative aspect-2/3 overflow-hidden bg-surface-highest">
          <img
            src={poster}
            alt={`Poster of ${title}`}
            loading="lazy"
            className="size-full object-cover group-hover:scale-110 transition-transform duration-300"
          />

          {/* Badge */}
          <span className="absolute top-2.5 left-2.5 z-2 text-[10px] font-black uppercase bg-accent text-white px-2 py-0.5 rounded">
            {(item.media_type || media_type) === "tv" ? "series" : "hd"}
          </span>
          {/* +18 */}
          {item.adult && (
            <span className="absolute top-2.5 right-2.5 z-2 text-[10px] font-black bg-red-600 px-2 py-0.5 rounded">
              +18
            </span>
          )}

          {/* Play Icon */}
          <div className="invisible opacity-0 absolute top-1/2 left-1/2 -translate-1/2 z-2 bg-accent text-white size-12 grid place-items-center rounded-full transition-all duration-300 group-hover:opacity-100 group-hover:visible">
            <Play fill="currentColor" />
          </div>

          {/* overlay */}
          <div className="invisible opacity-0 absolute top-0 inset-0 z-1 h-full bg-linear-to-t from-black/60 to-black/10  transition-all duration-300 group-hover:opacity-100 group-hover:visible"></div>
        </div>

        {/* description */}
        <div className="p-3.5 bg-surface-container">
          {/* Title */}
          <h2 className="w-full text-sm font-bold text-nowrap overflow-hidden text-ellipsis">
            {title}
          </h2>

          <div className="flex items-center justify-between text-[10px] sm:text-xs mt-2">
            {/* year */}
            <p className="text-muted-foreground">{year}</p>

            <div className="flex items-center gap-1 sm:gap-2 ">
              {/* fav */}
              <Heart
                size={12}
                fill="currentColor"
                className={`${isInWatchlist ? "text-accent" : "text-muted-foreground/70"}`}
              />

              {/* watch icon */}
              <Eye
                size={12}
                nonScalingStroke
                className={`${isInHistory ? "text-red-400" : "text-muted-foreground/70"}`}
              />

              {/* rate */}
              <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                <Star size={12} fill="currentColor" />
                {item.vote_average?.toFixed(1) || "N/A"}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
