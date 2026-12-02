import { useParams } from "react-router-dom";
import { useGetTvShowByIdQuery } from "../services/tmdbAPI";
import SkeletonDetailsPage from "../components/loaders/SkeletonDetailsPage";
import NotFound from "./NotFound";
import { useEffect, useState } from "react";
import Hero from "../components/detailsPage/Hero";
import Tabs from "../components/ui/Tabs";
import OverviewTab from "../components/detailsPage/tabs/OverviewTab";
import TrailerTab from "../components/detailsPage/tabs/TrailerTab";
import CastTab from "../components/detailsPage/tabs/CastTab";
import EpisodesTab from "../components/detailsPage/tabs/EpisodesTab";
import SimilarWorks from "../components/detailsPage/SimilarWorks";
import { Tv } from "lucide-react";
import ImagesTab from "../components/detailsPage/tabs/ImagesTab";
import { getFullDate } from "../features/getFullDate";
import { getVotecount } from "../features/getVoteCount";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "../features/watchlist/watchlistSlice";
import { addToHistory } from "../features/history/historySlice";

export default function TvShowDetails() {
  const { series_id } = useParams();
  const seriesId = Number(series_id);
  const { data, isLoading, isError } = useGetTvShowByIdQuery(seriesId);

  const creators =
    (data?.created_by.length ?? 0 > 0)
      ? data?.created_by.map((c) => c.name).join(", ")
      : data?.aggregate_credits.crew
          .filter((p) => p.jobs.some((j) => j.job === "Director"))
          .slice(0, 2)
          .map((d) => d.name)
          .join(", ");
  const trailer =
    data?.videos.results.find((t) => t.type === "Trailer") ||
    data?.videos.results.find((t) => t.type === "Teaser");
  const [watchMode, setWatchMode] = useState(false);

  const dispatch = useAppDispatch();
  const watchlistItems = useAppSelector((state) => state.watchlist);
  const isInWatchlist = watchlistItems.some((item) => item.id === seriesId);

  const handleOperationsWithWatchlist = () => {
    if (isInWatchlist && data)
      dispatch(
        removeFromWatchlist({
          id: data.id,
          media_type: "tv",
        }),
      );
    else if (data)
      dispatch(
        addToWatchlist({
          id: data.id,
          media_type: "tv",
          name: data.name,
          poster_path: data.poster_path,
          first_air_date: data.first_air_date,
          vote_average: data.vote_average,
        }),
      );
  };

  useEffect(() => {
    if (data)
      dispatch(
        addToHistory({
          id: data.id,
          media_type: "tv",
          name: data.name,
          poster_path: data.poster_path,
          first_air_date: data.first_air_date,
          vote_average: data.vote_average,
          visitedAt: Date.now(),
        }),
      );
  }, [seriesId, data, dispatch]);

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
            title={data.name}
            overview={data.overview}
            genres={data.genres}
            rate={data.vote_average}
            releaseDate={data.first_air_date}
            seasons={data.number_of_seasons}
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
                      {
                        label: "Creators",
                        value: creators || "N/A",
                      },
                      {
                        label: "Genres",
                        value:
                          data.genres.map((g) => g.name).join(", ") || "N/A",
                      },
                      { label: "Seasons", value: data.number_of_seasons },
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
                        value: getFullDate(data.first_air_date),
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
                title: "Episodes",
                content: <EpisodesTab seasons={data.seasons} />,
              },
              {
                title: "Cast",
                content: (
                  <CastTab cast={data.aggregate_credits.cast.slice(0, 15)} />
                ),
              },
              {
                title: "Gallery",
                content: (
                  <ImagesTab
                    name={data.name}
                    profiles={data.images.posters.slice(0, 20)}
                  />
                ),
              },
            ]}
            watchMode={watchMode}
            resetWatchMode={() => setWatchMode(false)}
          />

          {/* Similar Serieses */}
          <SimilarWorks
            icon={<Tv strokeWidth={2.5} />}
            title="Similar Series"
            items={data.recommendations.results}
          />
        </>
      )}
    </>
  );
}
