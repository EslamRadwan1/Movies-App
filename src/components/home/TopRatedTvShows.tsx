import { Star } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetTvShowsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../ui/MovieCard";
import SkeletonSlider from "../loaders/SkeletonSlider";

export default function TopRatedTvShows() {
  const { data, isLoading } = useGetTvShowsQuery({
    category: "top_rated",
    page: 1,
  });
  const navigate = useNavigate();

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
