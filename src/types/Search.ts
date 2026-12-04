import type { Movie } from "./movie";
import type { Person } from "./person";
import type { Response } from "./response";
import type { TvShow } from "./tvShow";

export type Search = Movie | TvShow | Person;

export type SearchResponse = Response & {
  results: Search[];
};

export type SearchParams = {
  query: string;
  page?: number;
};
