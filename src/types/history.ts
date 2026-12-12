import type { Movie } from "./movie";
import type { TvShow } from "./tvShow";
import type { Person } from "./person";

export type HistoryItems =
  | (Movie & {
      media_type: "movie";
      visitedAt: number;
    })
  | (TvShow & {
      media_type: "tv";
      visitedAt: number;
    })
  | (Person & {
      media_type: "person";
      visitedAt: number;
    });
