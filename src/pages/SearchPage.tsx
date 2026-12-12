import { useParams } from "react-router-dom";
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
import emptyResult from "../assets/emptysearch.svg";
import EmptyContent from "../components/ui/EmptyContent";
import { motion } from "motion/react";
import { pageVariants, staggerItemVariants } from "../animations/variants";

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
    <motion.section
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="page-settings"
    >
      {data?.results.length ? (
        <>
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
                    variants={staggerItemVariants}
                  />
                );
              }
              if (item.media_type === "movie" || item.media_type === "tv") {
                return (
                  <MovieCard
                    key={`${item.media_type}-${item.id}`}
                    item={item}
                    media_type={item.media_type}
                    variants={staggerItemVariants}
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
        <EmptyContent
          imgPath={emptyResult}
          description={`No results found for "${theQuery}"`}
        />
      )}
    </motion.section>
  );
}
