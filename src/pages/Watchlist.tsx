import { Heart } from "lucide-react";
import Breadcrumb from "../components/ui/Breadcrumb";
import Heading from "../components/ui/Heading";
import GridPageCards from "../components/ui/GridPageCards";
import { useAppSelector } from "../app/hooks";
import MovieCard from "../components/ui/MovieCard";
import PersonCard from "../components/ui/PersonCard";
import EmptyWatchlist from "../components/ui/EmptyWatchlist";

export default function Watchlist() {
  const watchlistItems = useAppSelector((state) => state.watchlist);
  return (
    <section className="page-settings">
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Page Heading */}
      <Heading title="Watchlist" icon={<Heart strokeWidth={2.5} />} />

      {/* Content */}
      {watchlistItems.length > 0 ? (
        <GridPageCards>
          {watchlistItems.map((item) => {
            if (item.media_type === "movie" || item.media_type === "tv") {
              return (
                <MovieCard
                  key={item.id}
                  item={item}
                  media_type={item.media_type}
                />
              );
            }
            if (item.media_type === "person") {
              return <PersonCard key={item.id} item={item} />;
            }
          })}
        </GridPageCards>
      ) : (
        <EmptyWatchlist />
      )}
    </section>
  );
}
