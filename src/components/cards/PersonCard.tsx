import { Eye, Heart, TrendingUp } from "lucide-react";
import type { Person } from "../../types/person";
import noImg from "../../assets/no-img.webp";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import type { Variants } from "motion/react";
import { motion } from "motion/react";

type PersonCardProps = {
  item: Person;
  variants?: Variants;
};

export default function PersonCard({ item, variants }: PersonCardProps) {
  const poster = item.profile_path
    ? `https://image.tmdb.org/t/p/h632${item.profile_path}`
    : noImg;

  const watchlistItems = useAppSelector((state) => state.watchlist);
  const isInWatchlist = watchlistItems.some(
    (watchlistItem) =>
      watchlistItem.id === item.id && watchlistItem.media_type === "person",
  );
  const historyItems = useAppSelector((state) => state.history);
  const isInHistory = historyItems.some(
    (historyItem) =>
      historyItem.id === item.id && historyItem.media_type === "person",
  );

  return (
    <motion.article
      variants={variants}
      className="group rounded-lg overflow-hidden cursor-pointer hover:drop-shadow-lg select-none"
    >
      <Link to={`/person/popular/details/${item.id}`}>
        {/* Poster */}
        <div className="relative aspect-2/3 overflow-hidden bg-surface-highest">
          <img
            src={poster}
            alt={`Poster of ${item.name}`}
            loading="lazy"
            className="size-full object-cover group-hover:scale-110 transition-transform duration-300"
          />

          {/* Show Icon */}
          <div className="invisible opacity-0 absolute top-1/2 left-1/2 -translate-1/2 z-2 bg-accent text-white size-12 grid place-items-center rounded-full transition-all duration-300 group-hover:opacity-100 group-hover:visible">
            <Eye />
          </div>

          {/* overlay */}
          <div className="invisible opacity-0 absolute top-0 inset-0 z-1 h-full bg-linear-to-t from-black/50 to-black/10  transition-all duration-300 group-hover:opacity-100 group-hover:visible"></div>
        </div>

        {/* description */}
        <div className="p-3.5 bg-surface-container">
          {/* Title */}
          <h2 className="w-full text-sm font-bold text-nowrap overflow-hidden text-ellipsis">
            {item.name}
          </h2>

          <div className="flex items-center justify-between text-[10px] sm:text-xs mt-2">
            {/* popularity */}
            <div className="flex items-center gap-1 text-accent">
              <TrendingUp size={12} fill="currentColor" />
              {item.popularity.toFixed(1) || "N/A"}
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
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
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
