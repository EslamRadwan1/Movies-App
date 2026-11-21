import { TrendingUp } from "lucide-react";
import { useGetTrendingAllQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import MovieCard from "../ui/MovieCard";
import SkeletonSlider from "../loaders/SkeletonSlider";

export default function TrendingNow() {
  const { data, isLoading } = useGetTrendingAllQuery({ page: 1 });
  const navigate = useNavigate();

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
