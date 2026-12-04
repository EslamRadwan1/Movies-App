import { createContext } from "react";

type SearchContextType = {
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
};

export const SearchContext = createContext<SearchContextType | null>(null);
