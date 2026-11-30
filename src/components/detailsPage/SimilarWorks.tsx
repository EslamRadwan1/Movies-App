import Heading from "../ui/Heading";
import Slider from "../ui/Slider";
import type { Movie } from "../../types/movie";
import MovieCard from "../ui/MovieCard";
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

      {/* Slider */}
      <Slider>
        {items.map((item) => (
          <MovieCard key={item.id} item={item} media_type={item.media_type} />
        ))}
      </Slider>
    </section>
  );
}
