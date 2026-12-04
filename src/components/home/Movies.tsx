import { Film } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../cards/MovieCard";
import type { TypesOfMovies } from "../../types/movie";
import SkeletonSlider from "../loaders/SkeletonSlider";
import { useEffect, useState } from "react";
import SliderNotFound from "../ui/SliderNotFound";

export default function Movies() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetMoviesQuery({
    category: "now_playing",
    page: page,
  });
  const navigate = useNavigate();
  const pagePath: TypesOfMovies = "now_playing";

  const [isReFetch, setIsReFetch] = useState(false);
  const handleReFetch = () => setIsReFetch(true);

  useEffect(() => {
    if (!isReFetch) return;
    if (isReFetch) setPage(1);
    setIsReFetch(false);
  }, [isReFetch]);

  return (
    <section id="movies" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<Film strokeWidth={2.5} />}
        title="Movies"
        withViewBtn
        onViewBtnClick={() => navigate(`/movies/${pagePath}`)}
      />

      {isLoading ? (
        <SkeletonSlider />
      ) : isError ? (
        <SliderNotFound reload={handleReFetch} />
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
