import { Route, Routes } from "react-router-dom";
import "./App.css";
import PageLayout from "./layouts/PageLayout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import TvShows from "./pages/TvShows";
import Trending from "./pages/Trending";
import People from "./pages/People";
import NotFound from "./pages/NotFound";
import MovieDetailsWrapper from "./pages/MovieDetailsWrapper";

function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="movies/">
          <Route index element={<Movies />} />
          <Route path=":category" element={<Movies />} />
          <Route path="details/:movie_id" element={<MovieDetailsWrapper />} />
        </Route>
        <Route path="tv-shows/">
          <Route index element={<TvShows />} />
          <Route path=":category" element={<TvShows />} />
        </Route>
        <Route path="trending" element={<Trending />} />
        <Route path="person/popular" element={<People />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
