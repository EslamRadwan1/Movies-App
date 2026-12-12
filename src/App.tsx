import { lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";

import "./App.css";
import PageLayout from "./layouts/PageLayout";

import Home from "./pages/Home";

// Lazy Pages
const MoviesWrapper = lazy(() => import("./pages/MoviesWrapper"));
const MovieDetailsWrapper = lazy(() => import("./pages/MovieDetailsWrapper"));
const TvShowsWrapper = lazy(() => import("./pages/TvShowsWrapper"));
const TvShowDetailsWrapper = lazy(() => import("./pages/TvShowDetailsWrapper"));
const People = lazy(() => import("./pages/People"));
const PersonDetailsWrapper = lazy(() => import("./pages/PersonDetailsWrapper"));
const Trending = lazy(() => import("./pages/Trending"));
const Watchlist = lazy(() => import("./pages/Watchlist"));
const History = lazy(() => import("./pages/History"));
const SearchPageWrapper = lazy(() => import("./pages/SearchPageWrapper"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<PageLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="movies/">
            <Route index element={<MoviesWrapper />} />
            <Route path=":category" element={<MoviesWrapper />} />
            <Route path="details/:movie_id" element={<MovieDetailsWrapper />} />
          </Route>
          <Route path="tv-shows/">
            <Route index element={<TvShowsWrapper />} />
            <Route path=":category" element={<TvShowsWrapper />} />
            <Route
              path="details/:series_id"
              element={<TvShowDetailsWrapper />}
            />
          </Route>
          <Route path="person/popular">
            <Route index element={<People />} />
            <Route
              path="details/:person_id"
              element={<PersonDetailsWrapper />}
            />
          </Route>

          <Route path="trending" element={<Trending />} />
          <Route path="watchlist" element={<Watchlist />} />
          <Route path="history" element={<History />} />
          <Route path="search/:searchFor" element={<SearchPageWrapper />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
