import { useLocation } from "react-router-dom";
import Breadcrumb from "../components/ui/Breadcrumb";
import usePagination from "../hooks/usePagination";
import { useGetPopularPersonsQuery } from "../services/tmdbAPI";
import { UsersRound } from "lucide-react";
import Heading from "../components/ui/Heading";
import { useEffect, useLayoutEffect } from "react";
import GridPageCards from "../components/ui/GridPageCards";
import PersonCard from "../components/ui/PersonCard";
import Pagination from "../components/ui/Pagination";

export default function People() {
  const {
    currentPage,
    handleNextPage,
    handlePrevPage,
    handleForwardTenPage,
    handleBackwardTenPage,
    handleGoToPage,
  } = usePagination();
  const { pathname } = useLocation();
  const { data, isLoading, isError } = useGetPopularPersonsQuery({
    page: currentPage,
  });
  const headingIcon = <UsersRound strokeWidth={2.5} />;
  const headingTitle = "Popular People";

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
            {data?.results.map((person) => (
              <PersonCard key={person.id} item={person} />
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
