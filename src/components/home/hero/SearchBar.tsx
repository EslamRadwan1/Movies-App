import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative w-lg max-w-[85%] mx-auto mt-10">
      <input
        type="search"
        placeholder="Search through thousands of movies...."
        className="bg-surface w-full h-14.5 pr-5 pl-12 rounded-full border border-primary dark:border-border-strong text-xs sm:text-sm cursor-text focus:outline-primary"
        disabled
      />
      <Search
        size={21}
        className=" absolute top-1/2 -translate-y-1/2 left-5 -mt-0.4 text-muted-foreground"
      />
    </div>
  );
}
