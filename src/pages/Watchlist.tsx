import { Heart } from "lucide-react";
import Breadcrumb from "../components/ui/Breadcrumb";
import Heading from "../components/ui/Heading";
import GridPageCards from "../components/ui/GridPageCards";
import { useAppSelector } from "../app/hooks";
import MovieCard from "../components/cards/MovieCard";
import PersonCard from "../components/cards/PersonCard";
import EmptyContent from "../components/ui/EmptyContent";
import img from "../assets/emptywatchlist.svg";
import type { Movie } from "../types/movie";
import type { TvShow } from "../types/tvShow";
import type { Person } from "../types/person";
import { motion } from "motion/react";
import { pageVariants, staggerItemVariants } from "../animations/variants";

export default function Watchlist() {
  const watchlistItems = useAppSelector((state) => state.watchlist);
  return (
    <motion.section
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="page-settings"
    >
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Page Heading */}
      <Heading title="Watchlist" icon={<Heart strokeWidth={2.5} />} />

      {/* Content */}
      {watchlistItems.length > 0 ? (
        <GridPageCards>
          {watchlistItems.map((item: Movie | TvShow | Person) => {
            if (item.media_type === "movie" || item.media_type === "tv") {
              return (
                <MovieCard
                  key={item.id}
                  item={item}
                  media_type={item.media_type}
                  variants={staggerItemVariants}
                />
              );
            }
            if (item.media_type === "person") {
              return (
                <PersonCard
                  key={item.id}
                  item={item}
                  variants={staggerItemVariants}
                />
              );
            }
          })}
        </GridPageCards>
      ) : (
        <EmptyContent
          imgPath={img}
          description="Your watchlist is empty. Add movies, TV shows, and people to your watchlist to keep track of what you want to watch or follow."
        />
      )}
    </motion.section>
  );
}
