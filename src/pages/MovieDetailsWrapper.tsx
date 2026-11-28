import { useParams } from "react-router-dom";
import MovieDetails from "./MovieDetails";

export default function MovieDetailsWrapper() {
  const { movie_id } = useParams();
  return <MovieDetails key={movie_id} />;
}
