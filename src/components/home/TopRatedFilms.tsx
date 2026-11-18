import { Trophy } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../ui/MovieCard";

export default function TopRatedFilms() {
  const { data, isLoading } = useGetMoviesQuery({
    category: "top_rated",
    page: 1,
  });
  const navigate = useNavigate();
  
  return (
    <section id="top-rated-films" className="section-settings">
      {/* Section Heading */}
      <SectionHeading
        icon={<Trophy strokeWidth={2.5} />}
        title="Top Rated Films"
        withViewBtn
        onViewBtnClick={() => navigate("/movies/top-rated")}
      />

      {isLoading ? (
        <p>LOADING...</p>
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
