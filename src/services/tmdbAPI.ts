import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { TrendingAllResponse } from "../types/trending";
import type {
  MovieDetails,
  MoviesResponse,
  TypesOfMovies,
} from "../types/movie";
import type {
  EpisodesSeasonType,
  TvShowDetails,
  TvShowResponse,
  TypesOfTvShows,
} from "../types/tvShow";
import type { PersonDetails, PersonResponse } from "../types/person";
import type { SearchParams, SearchResponse } from "../types/Search";

type pageArg = {
  page?: number;
};
type GetMoviesArgs = pageArg & {
  category: TypesOfMovies;
};
type GetTvShowsArgs = pageArg & {
  category: TypesOfTvShows;
};
type GetEpisodesArgs = { series_id: number; season_number: number };

const token =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZTk2NDBhNDg5M2U5ZWRmYWMxOWVhNTNiYWExZTkyNiIsIm5iZiI6MTc5NDI1MDk3Mi41NjQ5OTk4LCJzdWIiOiI2YWYyMThkYzFkNjFlYWVmNDAxNTUwNzYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.lqkzqznohocnUCTWy486WEk-yKaIVS1cfY-cC2QDV9E";

export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.themoviedb.org/3/",
    prepareHeaders: (headers) => {
      headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["trending", "movies", "tv", "persons"],
  endpoints: (builder) => ({
    getTrendingAll: builder.query<TrendingAllResponse, pageArg>({
      query: ({ page = 1 }) => `trending/all/week?language=en-US&page=${page}`,
      providesTags: ["trending"],
    }),
    getMovies: builder.query<MoviesResponse, GetMoviesArgs>({
      query: ({ category, page = 1 }) =>
        `movie/${category}?language=en-US&page=${page}`,
      providesTags: ["movies"],
    }),
    getMovieById: builder.query<MovieDetails, number>({
      query: (movie_id) =>
        `movie/${movie_id}?append_to_response=credits,videos,images,recommendations&language=en-US`,
    }),
    getTvShows: builder.query<TvShowResponse, GetTvShowsArgs>({
      query: ({ category, page = 1 }) =>
        `tv/${category}?language=en-US&page=${page}`,
      providesTags: ["tv"],
    }),
    getTvShowById: builder.query<TvShowDetails, number>({
      query: (series_id) =>
        `tv/${series_id}?append_to_response=aggregate_credits,videos,images,recommendations&language=en-US`,
    }),
    getTvShowEpisodesBySeason: builder.query<
      EpisodesSeasonType,
      GetEpisodesArgs
    >({
      query: ({ series_id, season_number }) =>
        `tv/${series_id}/season/${season_number}?language=en-US`,
    }),
    getPopularPersons: builder.query<PersonResponse, pageArg>({
      query: ({ page = 1 }) => `person/popular?language=en-US&page=${page}`,
      providesTags: ["persons"],
    }),
    getPersonById: builder.query<PersonDetails, number>({
      query: (person_id) =>
        `person/${person_id}?append_to_response=combined_credits,images&language=en-US`,
    }),
    searchMulti: builder.query<SearchResponse, SearchParams>({
      query: ({ query, page = 1 }) => ({
        url: "search/multi",
        params: {
          query,
          language: "en-US",
          page,
        },
      }),
    }),
  }),
});

export const {
  useGetTrendingAllQuery,
  useGetMoviesQuery,
  useGetTvShowsQuery,
  useGetPopularPersonsQuery,
  useGetMovieByIdQuery,
  useGetTvShowByIdQuery,
  useGetTvShowEpisodesBySeasonQuery,
  useGetPersonByIdQuery,
  useSearchMultiQuery,
} = tmdbApi;
