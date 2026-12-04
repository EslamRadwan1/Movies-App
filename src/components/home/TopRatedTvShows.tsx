import { Star } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetTvShowsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../cards/MovieCard";
import SkeletonSlider from "../loaders/SkeletonSlider";
import SliderNotFound from "../ui/SliderNotFound";
import { useEffect, useState } from "react";

export default function TopRatedTvShows() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetTvShowsQuery({
    category: "top_rated",
    page: page,
  });
  const navigate = useNavigate();

  const [isReFetch, setIsReFetch] = useState(false);
  const handleReFetch = () => setIsReFetch(true);

  useEffect(() => {
    if (!isReFetch) return;
    if (isReFetch) setPage(1);
    setIsReFetch(false);
  }, [isReFetch]);

  return (
    <section id="top-rated-tv" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<Star strokeWidth={2.5} />}
        title="Top Rated Tv Shows"
        withViewBtn
        onViewBtnClick={() => navigate("/tv-shows/top_rated")}
      />

      {isLoading ? (
        <SkeletonSlider />
      ) : isError ? (
        <SliderNotFound reload={handleReFetch} />
      ) : (
        <Slider>
          {data?.results.map((item) => (
            <MovieCard key={item.id} item={item} media_type="tv" />
          ))}
        </Slider>
      )}
    </section>
  );
}
