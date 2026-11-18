import type { Response } from "./response";

export type TypesOfMovies =
  | "now_playing"
  | "popular"
  | "top_rated"
  | "upcoming";

export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  title: string;
  overview: string;
  original_language: string;
  original_title: string;
  poster_path: string | null;
  popularity: number;
  release_date: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  softcore: boolean;
  media_type?: "movie";
};
export type MoviesResponse = Response & {
  results: Movie[];
};
