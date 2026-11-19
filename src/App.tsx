import { Route, Routes } from "react-router-dom";
import "./App.css";
import PageLayout from "./layouts/PageLayout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";

function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="movies/">
          <Route index element={<Movies />} />
          <Route path=":category" element={<Movies />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
