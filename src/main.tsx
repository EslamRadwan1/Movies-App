import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.tsx";
import { store } from "./app/store.ts";
import ThemeProvider from "./context/ThemeProvider.tsx";
import SearchProvider from "./context/SearchProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <Provider store={store}>
          <SearchProvider>
            <App />
          </SearchProvider>
        </Provider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
