import { Tv } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetTvShowsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../cards/MovieCard";
import SkeletonSlider from "../loaders/SkeletonSlider";
import { useEffect, useState } from "react";
import SliderNotFound from "../ui/SliderNotFound";

export default function TvShows() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetTvShowsQuery({
    category: "airing_today",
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
