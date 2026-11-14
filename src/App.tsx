import { Route, Routes } from "react-router-dom";
import "./App.css";
import PageLayout from "./layouts/PageLayout";

function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        {/* Pages Routes Here */}
      </Route>
    </Routes>
  );
}

export default App;
