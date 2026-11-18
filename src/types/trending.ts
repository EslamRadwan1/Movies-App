import type { Movie } from "./movie";
import type { Response } from "./response";
import type { TvShow } from "./tvShow";

export type TrendingAllResponse = Response & {
  results: (Movie | TvShow )[];
};

