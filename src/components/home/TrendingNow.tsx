import { TrendingUp } from "lucide-react";
import { useGetTrendingAllQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import SectionHeading from "../ui/SectionHeading";
import { useNavigate } from "react-router-dom";
import MovieCard from "../ui/MovieCard";

export default function TrendingNow() {
  const { data, isLoading } = useGetTrendingAllQuery({ page: 1 });
  const navigate = useNavigate();

  return (
    <section id="trending" className="section-settings">
      {/* Section Heading */}
      <SectionHeading
        icon={<TrendingUp strokeWidth={2.5} />}
        title="Trending Now"
        withViewBtn
        onViewBtnClick={() => navigate("/trending")}
      />

      {isLoading ? (
        <p>LOADING...</p>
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
