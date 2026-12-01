import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { HistoryItems } from "../../types/history";
import { toLocalStorage } from "../toLocalStorage";

const historyKey = "CMA-history";

const historySlice = createSlice({
  name: "history",
  initialState: getInitialHistory(),
  reducers: {
    addToHistory: (state, action: PayloadAction<HistoryItems>) => {
      const item = action.payload;
      const alreadyExists = state.some(
        (existingItem) =>
          existingItem.id === item.id &&
          existingItem.media_type === item.media_type,
      );
      if (!alreadyExists) {
        state.unshift(item);
        toLocalStorage(historyKey, state);
      }
    },
    removeFromHistory: (state, action: PayloadAction<HistoryItems>) => {
      const item = action.payload;
      const index = state.findIndex(
        (existingItem) =>
          existingItem.id === item.id &&
          existingItem.media_type === item.media_type,
      );
      if (index !== -1) {
        state.splice(index, 1);
        toLocalStorage(historyKey, state);
      }
    },
  },
});

function getInitialHistory(): HistoryItems[] {
  const storedHistory = localStorage.getItem(historyKey);
  if (storedHistory) return JSON.parse(storedHistory);
  return [];
}

export const { addToHistory, removeFromHistory } = historySlice.actions;
export default historySlice.reducer;
