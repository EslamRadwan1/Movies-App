import Heading from "../ui/Heading";
import Slider from "../ui/Slider";
import type { Movie } from "../../types/movie";
import MovieCard from "../cards/MovieCard";
import type { TvShow } from "../../types/tvShow";

type SimilarWorksProps = {
  icon: React.ReactNode;
  title: string;
  items: (Movie | TvShow)[];
};

export default function SimilarWorks({
  icon,
  title,
  items,
}: SimilarWorksProps) {
  return (
    <section className="section-settings -mt-10">
      {/* Section Heading */}
      <Heading icon={icon} title={title} />

      {/* If there are no similar works */}
      {items.length === 0 && (
        <p className="p-3 text-center text-muted-foreground text-sm">
          No similar works found.
        </p>
      )}

      {/* Slider */}
      <Slider>
        {items.map((item) => (
          <MovieCard key={item.id} item={item} media_type={item.media_type} />
        ))}
      </Slider>
    </section>
  );
}
