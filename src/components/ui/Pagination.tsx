import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useRef, useState } from "react";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  nextPage: () => void;
  prevPage: () => void;
  forwardTenPage: () => void;
  backwardTenPage: () => void;
  goToPage: (num: number) => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  nextPage,
  prevPage,
  forwardTenPage,
  backwardTenPage,
  goToPage,
}: PaginationProps) {
  const pages = new Array(totalPages)
    .fill(1)
    .map((page, index) => page + index);

  const inputRef = useRef<HTMLInputElement>(null);
  const [inputVal, setInputVal] = useState("");
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setInputVal(e.target.value);

  const handleEnterClick = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const page = Number(inputVal);
      if (!Number.isInteger(page)) return;
      if (page < 1) return;
      if (page > totalPages) {
        goToPage(totalPages);
        setInputVal("");
        inputRef.current?.blur();
        return;
      }

      goToPage(page);
      setInputVal("");
      inputRef.current?.blur();
    }
  };

  return (
    <div className="relative flex items-center justify-center gap-4 bg-primary-container/40 p-2 rounded-full my-10">
      {/* Left Arrows */}
      <div className="flex items-center">
        <button
          title="backward 10 pages"
          className="size-8 grid place-items-center rounded-full cursor-pointer transition-all duration-300 hover:bg-primary-container/40 disabled:text-muted-foreground disabled:cursor-no-drop"
          onClick={backwardTenPage}
          disabled={currentPage < 11}
        >
          <ChevronsLeft />
        </button>
        <button
          title="previous page"
          className="size-8 grid place-items-center rounded-full cursor-pointer transition-all duration-300 hover:bg-primary-container/40 disabled:text-muted-foreground disabled:cursor-no-drop"
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {currentPage > 1 && currentPage === totalPages && (
          <>
            <button
              title={`page ${currentPage - 1}`}
              className="size-8 grid place-items-center rounded-full cursor-pointer"
              onClick={() => goToPage(currentPage - 1)}
            >
              {currentPage - 1}
            </button>
          </>
        )}
        {pages.slice(currentPage - 1, currentPage + 2).map((page) => (
          <button
            key={page}
            title={`page ${page}`}
            className={`size-8 grid place-items-center rounded-full cursor-pointer transition-all duration-300 hover:bg-primary-container/40 ${currentPage === page && "bg-primary-container text-on-primary-container pointer-events-none"}`}
            onClick={() => goToPage(page)}
          >
            {page}
          </button>
        ))}
        {currentPage + 4 <= totalPages && (
          <>
            <span className="size-8 grid place-items-center rounded-full select-none">
              ...
            </span>
            <button
              title={`page ${currentPage + 4}`}
              className="size-8 grid place-items-center rounded-full cursor-pointer transition-all duration-300 hover:bg-primary-container/40"
              onClick={() => goToPage(currentPage + 4)}
            >
              {currentPage + 4}
            </button>
          </>
        )}
      </div>

      {/* Right Arrows */}
      <div className="flex items-center">
        <button
          title="next page"
          className="size-8 grid place-items-center rounded-full cursor-pointer transition-all duration-300 hover:bg-primary-container/40 disabled:text-muted-foreground disabled:cursor-no-drop"
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          <ChevronRight />
        </button>
        <button
          title="forward 10 pages"
          className="size-8 grid place-items-center rounded-full cursor-pointer transition-all duration-300 hover:bg-primary-container/40 disabled:text-muted-foreground disabled:cursor-no-drop"
          onClick={forwardTenPage}
          disabled={currentPage > totalPages - 10}
        >
          <ChevronsRight />
        </button>
      </div>

      {/* Go To Page Input */}
      <div
        className="absolute top-full md:relative h-full flex items-center gap-2 p-4 text-sm"
        onClick={() => inputRef.current?.focus()}
      >
        <span>Go To</span>
        <input
          className="w-15 bg-white text-black rounded-full px-2 outline-none border border-border-strong [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          type="number"
          min={1}
          max={totalPages}
          ref={inputRef}
          value={inputVal}
          onChange={handleInputChange}
          onKeyDown={handleEnterClick}
        />
        <span>Page</span>
      </div>
    </div>
  );
}
