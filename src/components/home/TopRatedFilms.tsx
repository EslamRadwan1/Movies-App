import { Trophy } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../ui/MovieCard";
import type { TypesOfMovies } from "../../types/movie";
import SkeletonSlider from "../loaders/SkeletonSlider";

export default function TopRatedFilms() {
  const { data, isLoading } = useGetMoviesQuery({
    category: "top_rated",
    page: 1,
  });
  const navigate = useNavigate();
  const pagePath: TypesOfMovies = "top_rated";

  return (
    <section id="top-rated-films" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<Trophy strokeWidth={2.5} />}
        title="Top Rated Films"
        withViewBtn
        onViewBtnClick={() => navigate(`/movies/${pagePath}`)}
      />

      {isLoading ? (
        <SkeletonSlider />
      ) : (
        <Slider>
          {data?.results.map((item) => (
            <MovieCard key={item.id} item={item} media_type="movie" />
          ))}
        </Slider>
      )}
    </section>
  );
}
