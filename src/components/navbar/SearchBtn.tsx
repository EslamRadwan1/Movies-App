import { Search } from "lucide-react";
import useSearch from "../../hooks/useSearch";

export default function SearchBtn() {
  const { openSearch } = useSearch();
  return (
    <>
      {/* Search [Large and Medium Screens] */}
      <div className="hidden sm:flex sm:items-center sm:justify-center relative">
        <button
          arila-label="Search"
          onFocus={openSearch}
          className="flex items-center gap-2 w-45 h-8 px-3 border border-border-strong rounded-full text-sm text-muted-foreground bg-surface/90 cursor-text placeholder:text-muted-foreground focus:outline-primary"
        >
          <Search size={16} aria-hidden="true" />
          Search...
        </button>
      </div>

      {/* Search [Mobile Screen] */}
      <button
        aria-label="Search"
        className="sm:hidden flex items-center justify-center text-muted-foreground p-3 cursor-pointer"
        onClick={openSearch}
      >
        <Search aria-hidden="true" />
      </button>
    </>
  );
}
