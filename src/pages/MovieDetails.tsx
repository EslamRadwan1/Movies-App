import { useParams } from "react-router-dom";
import { useGetMovieByIdQuery } from "../services/tmdbAPI";
import Hero from "../components/detailsPage/Hero";
import Tabs from "../components/ui/Tabs";
import OverviewTab from "../components/detailsPage/tabs/OverviewTab";
import TrailerTab from "../components/detailsPage/tabs/TrailerTab";
import { useState } from "react";
import CastTab from "../components/detailsPage/tabs/CastTab";
import SimilarWorks from "../components/detailsPage/SimilarWorks";
import { Film } from "lucide-react";
import SkeletonDetailsPage from "../components/loaders/SkeletonDetailsPage";
import NotFound from "./NotFound";
import ImagesTab from "../components/detailsPage/tabs/ImagesTab";

export default function MovieDetails() {
  const { movie_id } = useParams();
  const movieId = Number(movie_id);
  const { data, isLoading, isError } = useGetMovieByIdQuery(movieId);
  const director = data?.credits.crew.find(
    (person) => person.job === "Director",
  );
  const trailer =
    data?.videos.results.find((t) => t.type === "Trailer") ||
    data?.videos.results.find((t) => t.type === "Teaser");

  const [watchMode, setWatchMode] = useState(false);

  if (isLoading) return <SkeletonDetailsPage />;

  if (isError) return <NotFound />;

  return (
    <>
      {data && (
        <>
          {/* Hero */}
          <Hero
            backdropPath={data.backdrop_path}
            posterPath={data.poster_path}
            title={data.title}
            overview={data.overview}
            genres={data.genres}
            rate={data.vote_average}
            releaseDate={data.release_date}
            runtime={data.runtime}
            handleWatchTrailerClick={() => setWatchMode(true)}
          />

          {/* Tabs */}
          <Tabs
            tabs={[
              {
                title: "Overview",
                content: (
                  <OverviewTab
                    overview={data.overview}
                    director={director?.name ?? "N/A"}
                    genres={data.genres}
                    runtime={data.runtime}
                    languages={data.spoken_languages}
                    status={data.status}
                    releaseDate={data.release_date}
                    voteCount={data.vote_count}
                  />
                ),
              },
              { title: "Trailer", content: <TrailerTab trailer={trailer} /> },
              {
                title: "Cast",
                content: <CastTab cast={data.credits.cast.slice(0, 15)} />,
              },
              {
                title: "Gallery",
                content: (
                  <ImagesTab
                    name={data.title}
                    profiles={data.images.posters.slice(0, 20)}
                  />
                ),
              },
            ]}
            watchMode={watchMode}
            resetWatchMode={() => setWatchMode(false)}
          />

          {/* Similar Movies */}
          <SimilarWorks
            icon={<Film strokeWidth={2.5} />}
            title="Similar Movies"
            items={data.recommendations.results}
          />
        </>
      )}
    </>
  );
}
