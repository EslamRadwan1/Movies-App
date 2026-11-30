import type { Movie } from "./movie";
import type { Response } from "./response";
import type { TvShow } from "./tvShow";

export type Person = {
  adult: boolean;
  id: number;
  name: string;
  original_name: string;
  popularity: number;
  gender: number;
  known_for_department: string | null;
  profile_path: string | null;
  known_for: (Movie | TvShow)[];
  media_type?: "person";
  character?: string;
  roles: {
    character: string;
    episode_count: number;
    credit_id: string;
  }[];
};
export type PersonResponse = Response & {
  results: Person[];
};
