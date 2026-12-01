import { configureStore } from "@reduxjs/toolkit";
import { tmdbApi } from "../services/tmdbAPI";
import watchlistReducer from "../features/watchlist/watchlistSlice";
import historyReducer from "../features/history/historySlice";

export const store = configureStore({
  reducer: {
    [tmdbApi.reducerPath]: tmdbApi.reducer,
    watchlist: watchlistReducer,
    history: historyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tmdbApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
