import { useState } from "react";

function usePagination() {
  const [currentPage, setCurrentPage] = useState(1);

  const handleNextPage = () => setCurrentPage((prev) => prev + 1);
  const handlePrevPage = () => setCurrentPage((prev) => prev - 1);
  const handleForwardTenPage = () => setCurrentPage((prev) => prev + 10);
  const handleBackwardTenPage = () => setCurrentPage((prev) => prev - 10);
  const handleGoToPage = (num: number) => setCurrentPage(num);

  return {
    currentPage,
    handleNextPage,
    handlePrevPage,
    handleForwardTenPage,
    handleBackwardTenPage,
    handleGoToPage,
  };
}

export default usePagination;
