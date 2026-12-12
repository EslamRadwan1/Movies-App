import { RotateCcwClock } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import Breadcrumb from "../components/ui/Breadcrumb";
import Heading from "../components/ui/Heading";
import GridPageCards from "../components/ui/GridPageCards";
import MovieCard from "../components/cards/MovieCard";
import PersonCard from "../components/cards/PersonCard";
import type { Movie } from "../types/movie";
import type { TvShow } from "../types/tvShow";
import type { Person } from "../types/person";
import { clearHistory } from "../features/history/historySlice";
import EmptyContent from "../components/ui/EmptyContent";
import img from "../assets/emptyhistory.svg";
import { motion } from "motion/react";
import { pageVariants, staggerItemVariants } from "../animations/variants";

export default function History() {
  const histroyItems = useAppSelector((state) => state.history);
  const dispatch = useAppDispatch();

  const handleClearHistory = () => dispatch(clearHistory());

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
      <Heading
        title="Recently Viewed"
        icon={<RotateCcwClock strokeWidth={2.5} />}
      />

      {/* Content */}
      {histroyItems.length > 0 ? (
        <>
          <div className="p-4 text-sm text-muted-foreground font-fuzzy rounded-lg border border-accent bg-accent/30">
            <span>
              Your viewing history is automatically cleared after 30 days.
              Revisit any movie, TV show, or person to keep it in your history,
              or you can clear it now.{" "}
            </span>
            <span
              onClick={handleClearHistory}
              className="text-error underline text-[15px] cursor-pointer"
            >
              clear history
            </span>
          </div>
          <GridPageCards>
            {histroyItems.map((item: Movie | TvShow | Person) => {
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
        </>
      ) : (
        <EmptyContent
          imgPath={img}
          description="Your viewing history is empty. Movies, TV shows, and people you visit will appear here so you can easily find them again."
        />
      )}
    </motion.section>
  );
}
