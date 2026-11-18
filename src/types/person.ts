import type { Movie } from "./movie";
import type { Response } from "./response";
import type { TvShow } from "./tvShow";

export type Person = {
  adult: boolean;
  id: number;
  name: string;
  original_name: string;
  media_type: "person";
  popularity: number;
  gender: number;
  known_for_department: string | null;
  profile_path: string | null;
  known_for: (Movie | TvShow)[];
};
export type PersonResponse = Response & {
  results: Person[];
};
