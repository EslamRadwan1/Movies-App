import { useParams } from "react-router-dom";
import { useGetMovieByIdQuery } from "../services/tmdbAPI";
import Hero from "../components/detailsPage/Hero";
import Tabs from "../components/ui/Tabs";
import OverviewTab from "../components/detailsPage/tabs/OverviewTab";
import TrailerTab from "../components/detailsPage/tabs/TrailerTab";
import { useEffect, useState } from "react";
import CastTab from "../components/detailsPage/tabs/CastTab";
import SimilarWorks from "../components/detailsPage/SimilarWorks";
import { Film } from "lucide-react";
import SkeletonDetailsPage from "../components/loaders/SkeletonDetailsPage";
import NotFound from "./NotFound";
import ImagesTab from "../components/detailsPage/tabs/ImagesTab";
import { getRunTime } from "../features/getRunTime";
import { getFullDate } from "../features/getFullDate";
import { getVotecount } from "../features/getVoteCount";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "../features/watchlist/watchlistSlice";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addToHistory } from "../features/history/historySlice";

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

  const dispatch = useAppDispatch();
  const watchlistItems = useAppSelector((state) => state.watchlist);
  const isInWatchlist = watchlistItems.some((item) => item.id === movieId);

  const handleOperationsWithWatchlist = () => {
    if (isInWatchlist && data)
      dispatch(
        removeFromWatchlist({
          id: data.id,
          media_type: "movie",
        }),
      );
    else if (data)
      dispatch(
        addToWatchlist({
          id: data.id,
          media_type: "movie",
          title: data.title,
          poster_path: data.poster_path,
          release_date: data.release_date,
          vote_average: data.vote_average,
        }),
      );
  };

  useEffect(() => {
    if (data)
      dispatch(
        addToHistory({
          id: data.id,
          media_type: "movie",
          title: data.title,
          poster_path: data.poster_path,
          release_date: data.release_date,
          vote_average: data.vote_average,
          visitedAt: Date.now(),
        }),
      );
  }, [movieId, data, dispatch]);

  console.log(data)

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
            isSaved={isInWatchlist}
            onSaveClick={handleOperationsWithWatchlist}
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
                    overviewDetails={[
                      { label: "Director", value: director?.name ?? "N/A" },
                      {
                        label: "Genres",
                        value:
                          data.genres.map((g) => g.name).join(", ") || "N/A",
                      },
                      { label: "Runtime", value: getRunTime(data.runtime) },
                      {
                        label: "Languages",
                        value:
                          data.spoken_languages
                            .map((l) => l.english_name)
                            .join(", ") || "N/A",
                      },
                      { label: "Status", value: data.status },
                      {
                        label: "Release Date",
                        value: getFullDate(data.release_date),
                      },
                      {
                        label: "Vote Count",
                        value: getVotecount(data.vote_count),
                      },
                    ]}
                  />
                ),
              },
              { title: "Trailer", content: <TrailerTab trailer={trailer} /> },
              {
                title: "Cast",
                content: <CastTab cast={data.credits.cast} />,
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
