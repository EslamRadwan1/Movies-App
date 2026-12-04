import { TrendingUp } from "lucide-react";
import { useGetTrendingAllQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import MovieCard from "../cards/MovieCard";
import SkeletonSlider from "../loaders/SkeletonSlider";
import { useEffect, useState } from "react";
import SliderNotFound from "../ui/SliderNotFound";

export default function TrendingNow() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetTrendingAllQuery({ page: page });
  const navigate = useNavigate();

  const [isReFetch, setIsReFetch] = useState(false);
  const handleReFetch = () => setIsReFetch(true);

  useEffect(() => {
    if (!isReFetch) return;
    if (isReFetch) setPage(1);
    setIsReFetch(false);
  }, [isReFetch]);

  return (
    <section id="trending" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<TrendingUp strokeWidth={2.5} />}
        title="Trending Now"
        withViewBtn
        onViewBtnClick={() => navigate("/trending")}
      />

      {isLoading ? (
        <SkeletonSlider />
      ) : isError ? (
        <SliderNotFound reload={handleReFetch} />
      ) : (
        <Slider>
          {data?.results
            .filter(
              (item) => item.media_type === "movie" || item.media_type === "tv",
            )
            .map((item) => (
              <MovieCard
                key={item.id}
                item={item}
                media_type={item.media_type}
              />
            ))}
        </Slider>
      )}
    </section>
  );
}
