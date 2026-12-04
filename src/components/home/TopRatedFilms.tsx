import { Trophy } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../cards/MovieCard";
import type { TypesOfMovies } from "../../types/movie";
import SkeletonSlider from "../loaders/SkeletonSlider";
import SliderNotFound from "../ui/SliderNotFound";
import { useEffect, useState } from "react";

export default function TopRatedFilms() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetMoviesQuery({
    category: "top_rated",
    page: page,
  });
  const navigate = useNavigate();
  const pagePath: TypesOfMovies = "top_rated";

  const [isReFetch, setIsReFetch] = useState(false);
  const handleReFetch = () => setIsReFetch(true);

  useEffect(() => {
    if (!isReFetch) return;
    if (isReFetch) setPage(1);
    setIsReFetch(false);
  }, [isReFetch]);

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
