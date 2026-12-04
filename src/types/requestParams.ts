import type { TypesOfMovies } from "./movie";
import type { TypesOfTvShows } from "./tvShow";

export type CommonParams = {
  page?: number;
};
export type MoviesParams = CommonParams & {
  category: TypesOfMovies;
};
export type TvShowsParams = CommonParams & {
  category: TypesOfTvShows;
};
export type EpisodesParams = { series_id: number; season_number: number };

export type SearchParams = CommonParams & {
  query: string;
};
