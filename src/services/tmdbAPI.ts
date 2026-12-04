import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { TrendingAllResponse } from "../types/trending";
import type { MovieDetails, MoviesResponse } from "../types/movie";
import type {
  EpisodesSeasonType,
  TvShowDetails,
  TvShowResponse,
} from "../types/tvShow";
import type { PersonDetails, PersonResponse } from "../types/person";
import type { SearchResponse } from "../types/Search";
import type {
  CommonParams,
  EpisodesParams,
  MoviesParams,
  SearchParams,
  TvShowsParams,
} from "../types/requestParams";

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
    getTrendingAll: builder.query<TrendingAllResponse, CommonParams>({
      query: ({ page = 1 }) => ({
        url: "trending/all/week",
        params: {
          language: "en-US",
          page,
        },
      }),
      providesTags: ["trending"],
    }),
    getMovies: builder.query<MoviesResponse, MoviesParams>({
      query: ({ category, page = 1 }) => ({
        url: `movie/${category}`,
        params: {
          language: "en-US",
          page,
        },
      }),
      providesTags: ["movies"],
    }),
    getMovieById: builder.query<MovieDetails, number>({
      query: (movie_id) => ({
        url: `movie/${movie_id}`,
        params: {
          append_to_response: "credits,videos,images,recommendations",
          language: "en-US",
        },
      }),
    }),
    getTvShows: builder.query<TvShowResponse, TvShowsParams>({
      query: ({ category, page = 1 }) => ({
        url: `tv/${category}`,
        params: {
          language: "en-US",
          page,
        },
      }),
      providesTags: ["tv"],
    }),
    getTvShowById: builder.query<TvShowDetails, number>({
      query: (series_id) => ({
        url: `tv/${series_id}`,
        params: {
          append_to_response: "aggregate_credits,videos,images,recommendations",
          language: "en-US",
        },
      }),
    }),
    getTvShowEpisodesBySeason: builder.query<
      EpisodesSeasonType,
      EpisodesParams
    >({
      query: ({ series_id, season_number }) => ({
        url: `tv/${series_id}/season/${season_number}`,
        params: {
          language: "en-US",
        },
      }),
    }),
    getPopularPersons: builder.query<PersonResponse, CommonParams>({
      query: ({ page = 1 }) => ({
        url: "person/popular",
        params: {
          language: "en-US",
          page,
        },
      }),
      providesTags: ["persons"],
    }),
    getPersonById: builder.query<PersonDetails, number>({
      query: (person_id) => ({
        url: `person/${person_id}`,
        params: {
          append_to_response: "combined_credits,images",
          language: "en-US",
        },
      }),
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
