import { useState } from "react";
import { SearchContext } from "./SearchContext";

type SearchProviderProps = {
  children: React.ReactNode;
};

export default function SearchProvider({ children }: SearchProviderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const value = {
    isSearchOpen,
    openSearch,
    closeSearch,
  };

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
}
