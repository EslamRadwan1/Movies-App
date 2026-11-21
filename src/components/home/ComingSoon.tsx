import { CalendarDays } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../ui/MovieCard";
import type { TypesOfMovies } from "../../types/movie";
import SkeletonSlider from "../loaders/SkeletonSlider";

export default function ComingSoon() {
  const { data, isLoading } = useGetMoviesQuery({
    category: "upcoming",
    page: 1,
  });
  const navigate = useNavigate();
  const pagePath: TypesOfMovies = "upcoming";

  return (
    <section id="coming-soon" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<CalendarDays strokeWidth={2.5} />}
        title="Coming Soon"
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
