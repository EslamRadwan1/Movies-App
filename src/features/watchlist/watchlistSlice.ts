import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { toLocalStorage } from "../toLocalStorage";
import type { WatchlistItem } from "../../types/watchlilst";

const watchlistKey = "CMA-watchlist";

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState: getInitialWatchlist(),
  reducers: {
    addToWatchlist: (state, action: PayloadAction<WatchlistItem>) => {
      const item = action.payload;
      const alreadyExists = state.some(
        (existingItem) =>
          existingItem.id === item.id &&
          existingItem.media_type === item.media_type,
      );
      if (!alreadyExists) {
        state.push(item);
        toLocalStorage(watchlistKey, state);
      }
    },
    removeFromWatchlist: (state, action: PayloadAction<WatchlistItem>) => {
      const item = action.payload;
      const index = state.findIndex(
        (existingItem) =>
          existingItem?.id === item.id &&
          existingItem?.media_type === item.media_type,
      );
      if (index !== -1) {
        state.splice(index, 1);
        toLocalStorage(watchlistKey, state);
      }
    },
  },
});

function getInitialWatchlist(): WatchlistItem[] {
  const storedWatchlist = localStorage.getItem(watchlistKey);
  if (storedWatchlist) return JSON.parse(storedWatchlist);
  return [];
}

export const { addToWatchlist, removeFromWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
