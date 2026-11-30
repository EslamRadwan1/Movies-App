import type { Image, Person } from "./person";
import type { Response } from "./response";
import type { TrailerType } from "./trailer";

export type TypesOfMovies =
  | "now_playing"
  | "popular"
  | "top_rated"
  | "upcoming";

export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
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

export type MovieDetails = Movie & {
  budget: number;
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
  revenue: number;
  runtime: number;
  spoken_languages: {
    english_name: string;
    iso_639_1: string | null;
    name: string;
  }[];
  status: string;
  tagline: string;
  credits: {
    cast: Person[];
    crew: {
      id: number;
      name: string;
      job: string;
      department: string;
      profile_path: string | null;
    }[];
  };
  videos: {
    results: TrailerType[];
  };
  images: {
    backdrops: Image[];
    logos: Image[];
    posters: Image[];
  };
  belongs_to_collection: {
    id: number;
    name: string;
    backdrop_path: string | null;
    poster_path: string | null;
  };
  recommendations: MoviesResponse;
};

export type MoviesResponse = Response & {
  results: Movie[];
};
