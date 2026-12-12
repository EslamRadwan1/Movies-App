import type { Movie } from "./movie";
import type { TvShow } from "./tvShow";
import type { Person } from "./person";

export type WatchlistItem =
  | (Movie & { media_type: "movie" })
  | (TvShow & { media_type: "tv" })
  | (Person & { media_type: "person" });
