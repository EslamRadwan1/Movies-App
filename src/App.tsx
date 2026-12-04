import { Route, Routes } from "react-router-dom";
import "./App.css";
import PageLayout from "./layouts/PageLayout";
import Home from "./pages/Home";
import MoviesWrapper from "./pages/MoviesWrapper";
import MovieDetailsWrapper from "./pages/MovieDetailsWrapper";
import Trending from "./pages/Trending";
import People from "./pages/People";
import NotFound from "./pages/NotFound";
import TvShowsWrapper from "./pages/TvShowsWrapper";
import TvShowDetailsWrapper from "./pages/TvShowDetailsWrapper";
import Watchlist from "./pages/Watchlist";
import History from "./pages/History";
import SearchPageWrapper from "./pages/SearchPageWrapper";
import PersonDetailsWrapper from "./pages/PersonDetailsWrapper";

function App() {
  return (
    <Routes>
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
          <Route path="details/:series_id" element={<TvShowDetailsWrapper />} />
        </Route>
        <Route path="person/popular">
          <Route index element={<People />} />
          <Route path="details/:person_id" element={<PersonDetailsWrapper />} />
        </Route>

        <Route path="trending" element={<Trending />} />
        <Route path="watchlist" element={<Watchlist />} />
        <Route path="history" element={<History />} />
        <Route path="search/:searchFor" element={<SearchPageWrapper />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
