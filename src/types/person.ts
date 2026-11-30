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
  roles?: {
    character: string;
    episode_count: number;
    credit_id: string;
  }[];
};

export type PersonDetails = {
  adult: boolean;
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  deathday: string | null;
  gender: number;
  known_for_department: string;
  place_of_birth: string | null;
  popularity: number;
  profile_path: string | null;
  images: {
    profiles: Image[];
  };
  combined_credits: {
    cast: (Movie | TvShow)[];
    crew: (Movie | TvShow)[];
  };
  also_known_as: string[];
};

export type Image = {
  aspect_ratio: number;
  width: number;
  height: number;
  file_path: string | null;
  iso_639_1: string | null;
  iso_3166_1: string | null;
  vote_average: number;
  vote_count: number;
};

export type PersonResponse = Response & {
  results: Person[];
};
