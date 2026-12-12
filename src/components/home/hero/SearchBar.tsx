import { Search } from "lucide-react";
import useSearch from "../../../hooks/useSearch";
import type { Variants } from "motion/react";
import { motion } from "motion/react";

type SearchBarProps = {
  variants?: Variants;
};

export default function SearchBar({ variants }: SearchBarProps) {
  const { openSearch } = useSearch();
  return (
    <motion.button
      variants={variants}
      arila-label="Search"
      onClick={openSearch}
      className="relative w-lg max-w-[85%] mx-auto mt-10 flex items-center gap-2 h-14.5 px-5 rounded-full border border-primary dark:border-border-strong text-xs sm:text-sm text-muted-foreground bg-surface cursor-text focus:outline-primary"
    >
      <Search size={20} aria-hidden="true" />
      Search through thousands of movies....
    </motion.button>
  );
}
