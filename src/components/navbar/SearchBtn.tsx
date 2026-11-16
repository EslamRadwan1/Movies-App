import { Search } from "lucide-react";

export default function SearchBtn() {
  return (
    <>
      {/* Search [Large and Medium Screens] */}
      <div className="hidden sm:flex sm:items-center sm:justify-center relative">
        <input
          type="search"
          placeholder="Search..."
          className="w-45 h-8 pr-2 pl-8 border border-border-strong rounded-full text-sm text-foreground bg-surface/90 cursor-text placeholder:text-muted-foreground"
          disabled
          arila-label="Search Input"
        />
        <div className="absolute left-0 flex items-center justify-center px-3 h-full text-muted-foreground">
          <Search size={16} aria-hidden="true" />
        </div>
      </div>

      {/* Search [Mobile Screen] */}
      <div
        aria-label="Search Icon"
        className="sm:hidden flex items-center justify-center text-muted-foreground p-3 cursor-pointer"
      >
        <Search aria-hidden="true" />
      </div>
    </>
  );
}
