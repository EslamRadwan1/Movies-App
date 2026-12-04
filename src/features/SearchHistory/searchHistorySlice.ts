import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { toLocalStorage } from "../toLocalStorage";

const searchHistoryKey = "CMA-searchHistory";

const searchHistorySlice = createSlice({
  name: "searchHistory",
  initialState: getInitialSearchHistory(),
  reducers: {
    addToSearchHistory: (state, action: PayloadAction<string>) => {
      const item = action.payload;
      const existingIndex = state.findIndex(
        (existingItem) => existingItem === item,
      );
      if (existingIndex !== -1) {
        state.splice(existingIndex, 1);
      }
      state.unshift(item);
      toLocalStorage(searchHistoryKey, state);
    },
    removeFromSearchHistory: (state, action: PayloadAction<string>) => {
      const item = action.payload;
      const existingIndex = state.findIndex(
        (existingItem) => existingItem === item,
      );
      if (existingIndex !== -1) {
        state.splice(existingIndex, 1);
        toLocalStorage(searchHistoryKey, state);
      }
    },
  },
});

function getInitialSearchHistory(): string[] {
  const storedSearchHistory = localStorage.getItem(searchHistoryKey);
  if (storedSearchHistory) return JSON.parse(storedSearchHistory);
  return [];
}

export const { addToSearchHistory, removeFromSearchHistory } =
  searchHistorySlice.actions;
export default searchHistorySlice.reducer;
