import { useParams } from "react-router-dom";
import { useGetMoviesQuery } from "../services/tmdbAPI";
import type { TypesOfMovies } from "../types/movie";
import { CalendarDays, Clapperboard, Play, Star } from "lucide-react";
import Heading from "../components/ui/Heading";
import GridPageCards from "../components/ui/GridPageCards";
import MovieCard from "../components/ui/MovieCard";
import Breadcrumb from "../components/ui/Breadcrumb";
import Pagination from "../components/ui/Pagination";
import { useEffect, useLayoutEffect } from "react";
import usePagination from "../hooks/usePagination";

export default function Movies() {
  const {
    currentPage,
    handleNextPage,
    handlePrevPage,
    handleForwardTenPage,
    handleBackwardTenPage,
    handleGoToPage,
  } = usePagination();

  const { category } = useParams();
  const path: TypesOfMovies = (category as TypesOfMovies) || "now_playing";
  const { data, isLoading, isError } = useGetMoviesQuery({
    category: path,
    page: currentPage,
  });

  const headingIcons: Record<TypesOfMovies, React.ReactNode> = {
    now_playing: <Play strokeWidth={2.5} />,
    popular: <Clapperboard strokeWidth={2.5} />,
    top_rated: <Star strokeWidth={2.5} />,
    upcoming: <CalendarDays strokeWidth={2.5} />,
  };
  const headingIcon = headingIcons[path];

  const headingTitle = path.split("_").join(" ");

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
    <section className="section-settings mt-10 space-y-6">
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
            {data?.results.map((movie) => (
              <MovieCard key={movie.id} item={movie} media_type="movie" />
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
