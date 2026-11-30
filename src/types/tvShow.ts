import type { Image, Person } from "./person";
import type { Response } from "./response";
import type { TrailerType } from "./trailer";

export type TypesOfTvShows =
  | "airing_today"
  | "on_the_air"
  | "popular"
  | "top_rated";

export type TvShow = {
  adult: boolean;
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  id: number;
  name: string;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  vote_average: number;
  vote_count: number;
  softcore: boolean;
  media_type?: "tv";
};

export type TvShowDetails = TvShow & {
  created_by: {
    credit_id: string;
    gender: number;
    id: number;
    name: string;
    original_name: string;
    profile_path: string;
  }[];
  number_of_seasons: number;
  number_of_episodes: number;
  genres: {
    id: number;
    name: string;
  }[];
  origin_country: string[];
  production_companies: {
    id: number;
    name: string;
    logo_path: string | null;
    origin_country: string;
  }[];
  spoken_languages: {
    english_name: string;
    iso_639_1: string | null;
    name: string;
  }[];
  status: string;
  tagline: string;
  aggregate_credits: {
    cast: Person[];
    crew: {
      id: number;
      name: string;
      jobs: {
        job: string;
        episode_count: number;
        credit_id: string;
      }[];
      known_for_department: string;
      profile_path: string | null;
    }[];
  };
  networks: {
    id: number;
    logo_path: string;
    name: string;
    origin_country: string;
  }[];
  seasons: Season[];
  videos: {
    results: TrailerType[];
  };
  images: {
    backdrops: Image[];
    logos: Image[];
    posters: Image[];
  };
  recommendations: TvShowResponse;
};

export type Season = {
  id: number;
  name: string;
  overview: string;
  air_date: string;
  episode_count: number;
  poster_path: string;
  season_number: number;
  vote_average: number;
};

export type EpisodesSeasonType = {
  id: number;
  name: string;
  overview: string;
  episodes: {
    id: number;
    name: string;
    overview: string;
    runtime: number;
    air_date: string;
    episode_number: number;
    season_number: number;
    episode_type: string;
    show_id: number;
    still_path: string;
    vote_average: number;
    vote_count: number;
  }[];
  air_date: string;
  poster_path: string;
  season_number: number;
  vote_average: number;
  networks: {
    id: number;
    logo_path: string;
    name: string;
    origin_country: string;
  }[];
  _id: string;
};

export type TvShowResponse = Response & {
  results: TvShow[];
};
