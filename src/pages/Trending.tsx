import { TrendingUp } from "lucide-react";
import Breadcrumb from "../components/ui/Breadcrumb";
import usePagination from "../hooks/usePagination";
import Heading from "../components/ui/Heading";
import { useGetTrendingAllQuery } from "../services/tmdbAPI";
import GridPageCards from "../components/ui/GridPageCards";
import MovieCard from "../components/ui/MovieCard";
import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import Pagination from "../components/ui/Pagination";

export default function Trending() {
  const {
    currentPage,
    handleNextPage,
    handlePrevPage,
    handleForwardTenPage,
    handleBackwardTenPage,
    handleGoToPage,
  } = usePagination();
  const { pathname } = useLocation();
  const { data, isLoading, isError } = useGetTrendingAllQuery({
    page: currentPage,
  });
  const headingIcon = <TrendingUp strokeWidth={2.5} />;
  const headingTitle = "Trending";

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [currentPage]);

  useEffect(() => {
    handleGoToPage(1);
  }, [pathname, handleGoToPage]);

  if (isError) return <p className="mt-20">Not Found</p>;

  return (
    <section className="page-settings">
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Page Heading */}
      <Heading icon={headingIcon} title={headingTitle} />

      {/* Content */}
      {isLoading ? (
        <p>LOADING...</p>
      ) : (
        <>
          <GridPageCards>
            {data?.results.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </GridPageCards>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={data?.total_pages ?? 0}
            nextPage={handleNextPage}
            prevPage={handlePrevPage}
            forwardTenPage={handleForwardTenPage}
            backwardTenPage={handleBackwardTenPage}
            goToPage={handleGoToPage}
          />
        </>
      )}
    </section>
  );
}
