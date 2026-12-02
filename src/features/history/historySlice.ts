import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { HistoryItems } from "../../types/history";
import { toLocalStorage } from "../toLocalStorage";

const historyKey = "CMA-history";
const ONE_MONTH = 30 * 24 * 60 * 60 * 1000;

const historySlice = createSlice({
  name: "history",
  initialState: getInitialHistory(),
  reducers: {
    addToHistory: (state, action: PayloadAction<HistoryItems>) => {
      const item = action.payload;
      const existingIndex = state.findIndex(
        (existingItem) =>
          existingItem.id === item.id &&
          existingItem.media_type === item.media_type,
      );
      if (existingIndex !== -1) {
        state.splice(existingIndex, 1);
      }
      state.unshift(item);
      toLocalStorage(historyKey, state);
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
    clearHistory: () => {
      toLocalStorage(historyKey, []);
      return [];
    },
  },
});

function getInitialHistory(): HistoryItems[] {
  const storedHistory = localStorage.getItem(historyKey);
  if (storedHistory) {
    const parsed: HistoryItems[] = JSON.parse(storedHistory);
    const cleanedHistory = cleanExpiredHistory(parsed);
    toLocalStorage(historyKey, cleanedHistory);
    return cleanedHistory;
  }
  return [];
}

function cleanExpiredHistory(state: HistoryItems[]) {
  const now = Date.now();
  return state.filter((item) => now - item.visitedAt < ONE_MONTH);
}

export const { addToHistory, removeFromHistory, clearHistory } = historySlice.actions;
export default historySlice.reducer;
