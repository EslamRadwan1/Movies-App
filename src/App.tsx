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
        <Route path="trending" element={<Trending />} />
        <Route path="person/popular" element={<People />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
