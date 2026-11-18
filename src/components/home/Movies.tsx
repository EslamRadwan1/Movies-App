import { Film } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import MovieCard from "../ui/MovieCard";

export default function Movies() {
  const { data, isLoading } = useGetMoviesQuery({
    category: "now_playing",
    page: 1,
  });
  const navigate = useNavigate();

  return (
    <section id="movies" className="section-settings">
      {/* Section Heading */}
      <SectionHeading
        icon={<Film strokeWidth={2.5} />}
        title="Movies"
        withViewBtn
        onViewBtnClick={() => navigate("/movies/now-playing")}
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
