import { useParams } from "react-router-dom";
import Breadcrumb from "../components/ui/Breadcrumb";
import Heading from "../components/ui/Heading";
import usePagination from "../hooks/usePagination";
import type { TypesOfTvShows } from "../types/tvShow";
import { useGetTvShowsQuery } from "../services/tmdbAPI";
import { CirclePlay, Clapperboard, Star, Tv } from "lucide-react";
import { useEffect, useLayoutEffect } from "react";
import GridPageCards from "../components/ui/GridPageCards";
import MovieCard from "../components/ui/MovieCard";
import Pagination from "../components/ui/Pagination";

export default function TvShows() {
  const {
    currentPage,
    handleNextPage,
    handlePrevPage,
    handleForwardTenPage,
    handleBackwardTenPage,
    handleGoToPage,
  } = usePagination();
  const { category } = useParams();
  const path: TypesOfTvShows = (category as TypesOfTvShows) || "airing_today";
  const { data, isLoading, isError } = useGetTvShowsQuery({
    category: path,
    page: currentPage,
  });

  const headingIcons: Record<TypesOfTvShows, React.ReactNode> = {
    airing_today: <CirclePlay strokeWidth={2.5} />,
    on_the_air: <Tv strokeWidth={2.5} />,
    popular: <Clapperboard strokeWidth={2.5} />,
    top_rated: <Star strokeWidth={2.5} />,
  };
  const headingIcon = headingIcons[path];
  const headingTitle = path.split("_").join(" ");
console.log(data?.total_pages)
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [currentPage]);

  useEffect(() => {
    handleGoToPage(1);
  }, [path, handleGoToPage]);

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
            {data?.results.map((tvShow) => (
              <MovieCard key={tvShow.id} item={tvShow} media_type="tv" />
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
