import { useParams } from "react-router-dom";
import { useGetPersonByIdQuery } from "../services/tmdbAPI";
import NotFound from "./NotFound";
import SkeletonDetailsPage from "../components/loaders/SkeletonDetailsPage";
import Hero from "../components/detailsPage/Hero";
import { useEffect, useState } from "react";
import Tabs from "../components/ui/Tabs";
import OverviewTab from "../components/detailsPage/tabs/OverviewTab";
import ImagesTab from "../components/detailsPage/tabs/ImagesTab";
import SimilarWorks from "../components/detailsPage/SimilarWorks";
import { Video } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "../features/watchlist/watchlistSlice";
import { addToHistory } from "../features/history/historySlice";

export default function PersonDetails() {
  const { person_id } = useParams();
  const personId = Number(person_id);
  const { data, isLoading, isError } = useGetPersonByIdQuery(personId);
  const [watchMode, setWatchMode] = useState(false);

  const knownFor = data?.combined_credits.cast
    // filter Talk Shows
    .filter((item) => !item.genre_ids?.includes(10767))
    // Sort Based on Popularity
    .sort((a, b) => b.popularity - a.popularity);

  const uniqueCreditsCast = Array.from(
    new Map(knownFor?.map((item) => [item.id, item])).values(),
  );
  const uniqueCreditsCrew = Array.from(
    new Map(
      data?.combined_credits.crew.map((item) => [item.id, item]),
    ).values(),
  );
  const personWorks =
    uniqueCreditsCast.length === 0
      ? uniqueCreditsCrew.slice(0, 20)
      : uniqueCreditsCast.slice(0, 20);

  const dispatch = useAppDispatch();
  const watchlistItems = useAppSelector((state) => state.watchlist);
  const isInWatchlist = watchlistItems.some((item) => item.id === personId);
  const handleOperationsWithWatchlist = () => {
    if (isInWatchlist && data)
      dispatch(
        removeFromWatchlist({
          id: data.id,
          media_type: "person",
        }),
      );
    else if (data)
      dispatch(
        addToWatchlist({
          id: data.id,
          media_type: "person",
          name: data.name,
          profile_path: data.profile_path,
          popularity: data.popularity,
        }),
      );
  };

  useEffect(() => {
    if (data)
      dispatch(
        addToHistory({
          id: data.id,
          media_type: "person",
          name: data.name,
          profile_path: data.profile_path,
          popularity: data.popularity,
          visitedAt: Date.now(),
        }),
      );
  }, [personId, data, dispatch]);

  if (isLoading) return <SkeletonDetailsPage />;

  if (isError) return <NotFound />;

  return (
    <>
      {data && (
        <>
          {/* Hero */}
          <Hero
            backdropPath={data.profile_path}
            posterPath={data.profile_path}
            title={data.name}
            overview={data.biography}
            department={data.known_for_department || "N/A"}
            popularity={data.popularity}
            gender={data.gender}
            isPerson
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
                    overview={data.biography}
                    overviewDetails={[
                      {
                        label: "Department",
                        value: data.known_for_department || "N/A",
                      },
                      { label: "Birthday", value: data.birthday || "N/A" },
                      { label: "Deathday", value: data.deathday },
                      {
                        label: "Gender",
                        value:
                          data.gender === 1
                            ? "Female"
                            : data.gender === 2
                              ? "Male"
                              : "Unknown",
                      },
                      {
                        label: "Place of Birth",
                        value: data.place_of_birth || "N/A",
                      },
                      {
                        label: "Popularity",
                        value: data.popularity.toFixed(1),
                      },
                    ]}
                  />
                ),
              },
              {
                title: "Gallery",
                content: (
                  <ImagesTab name={data.name} profiles={data.images.profiles} />
                ),
              },
            ]}
            watchMode={watchMode}
            resetWatchMode={() => setWatchMode(false)}
          />

          {/* Related Works */}
          <SimilarWorks
            icon={<Video strokeWidth={2.5} />}
            title={`${data.name}'s Works`}
            items={personWorks}
          />
        </>
      )}
    </>
  );
}
