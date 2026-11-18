import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { TrendingAllResponse } from "../types/trending";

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
  tagTypes: ["trending"],
  endpoints: (builder) => ({
    getTrendingAll: builder.query<TrendingAllResponse, void>({
      query: () => "trending/all/week?language=en-US",
      providesTags: ["trending"],
    }),
  }),
});

export const { useGetTrendingAllQuery } = tmdbApi;
