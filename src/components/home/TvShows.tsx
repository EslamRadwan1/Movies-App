import { Tv } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetTvShowsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../ui/MovieCard";
import SkeletonSlider from "../loaders/SkeletonSlider";

export default function TvShows() {
  const { data, isLoading } = useGetTvShowsQuery({
    category: "airing_today",
    page: 1,
  });
  const navigate = useNavigate();

  return (
    <section id="tv-shows" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<Tv strokeWidth={2.5} />}
        title="Tv Shows"
        withViewBtn
        onViewBtnClick={() => navigate("/tv-shows/airing_today")}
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
