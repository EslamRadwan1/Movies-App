import { useLocation } from "react-router-dom";
import { useGetMoviesQuery } from "../services/tmdbAPI";
import type { TypesOfMovies } from "../types/movie";

export default function Movies() {
  const { pathname } = useLocation();
  const path = pathname.split("/")[2] as TypesOfMovies;

  const { data, isLoading } = useGetMoviesQuery({ category: path });

  if (isLoading) return <p>LOADING...</p>;

  return <div>{data?.results.map((movie) => movie.title)}</div>;
}
