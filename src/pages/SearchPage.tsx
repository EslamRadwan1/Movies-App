import { useParams } from "react-router-dom";
import Breadcrumb from "../components/ui/Breadcrumb";
import Pagination from "../components/ui/Pagination";
import usePagination from "../hooks/usePagination";
import Heading from "../components/ui/Heading";
import GridPageCards from "../components/ui/GridPageCards";
import { useSearchMultiQuery } from "../services/tmdbAPI";
import { Search } from "lucide-react";
import MovieCard from "../components/cards/MovieCard";
import PersonCard from "../components/cards/PersonCard";
import SkeletonPage from "../components/loaders/SkeletonPage";
import NotFound from "./NotFound";
import NoResults from "../components/SearchModal/NoResults";

export default function SearchPage() {
  const {
    currentPage,
    handleNextPage,
    handlePrevPage,
    handleForwardTenPage,
    handleBackwardTenPage,
    handleGoToPage,
  } = usePagination();

  const { searchFor } = useParams();
  const theQuery = searchFor?.toString() ?? "";
  const { data, isLoading, isError } = useSearchMultiQuery({
    query: theQuery,
    page: currentPage,
  });

  if (isLoading) return <SkeletonPage />;

  if (isError) return <NotFound />;

  return (
    <section className="page-settings">
      {data?.results.length ? (
        <>
          {/* Breadcrumb */}
          <Breadcrumb />
          {/* Page Heading */}
          <Heading
            icon={<Search size={20} className="shrink-0" />}
            title={`Results for "${searchFor}"`}
          />
          {/* Content */}
          <GridPageCards>
            {data?.results.map((item) => {
              if (item.media_type === "person") {
                return (
                  <PersonCard
                    key={`${item.media_type}-${item.id}`}
                    item={item}
                  />
                );
              }
              if (item.media_type === "movie" || item.media_type === "tv") {
                return (
                  <MovieCard
                    key={`${item.media_type}-${item.id}`}
                    item={item}
                    media_type={item.media_type}
                  />
                );
              }
            })}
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
      ) : (
        <NoResults message={`No results found for "${theQuery}"`} />
      )}
    </section>
  );
}
