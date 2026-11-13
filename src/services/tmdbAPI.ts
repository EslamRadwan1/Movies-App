import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.themoviedb.org/3/",
  }),
  tagTypes: ["test"],
  endpoints: (builder) => ({
    getTest: builder.query({
      query: () => "",
      providesTags: ["test"],
    }),
  }),
});

export const { useGetTestQuery } = tmdbApi;
