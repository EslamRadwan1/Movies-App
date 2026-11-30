import { useParams } from "react-router-dom";
import { useGetPersonByIdQuery } from "../services/tmdbAPI";
import NotFound from "./NotFound";
import SkeletonDetailsPage from "../components/loaders/SkeletonDetailsPage";
import Hero from "../components/detailsPage/Hero";
import { useState } from "react";
import Tabs from "../components/ui/Tabs";
import OverviewTab from "../components/detailsPage/tabs/OverviewTab";
import ImagesTab from "../components/detailsPage/tabs/ImagesTab";
import SimilarWorks from "../components/detailsPage/SimilarWorks";
import { Video } from "lucide-react";

export default function PersonDetails() {
  const { person_id } = useParams();
  const personId = Number(person_id);
  const { data, isLoading, isError } = useGetPersonByIdQuery(personId);
  const [watchMode, setWatchMode] = useState(false);

  const uniqueCreditsCast = Array.from(
    new Map(
      data?.combined_credits.cast.map((item) => [item.id, item]),
    ).values(),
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
            department={data.known_for_department}
            popularity={data.popularity}
            gender={data.gender}
            isPerson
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
                    department={data.known_for_department}
                    birthday={data.birthday}
                    deathday={data.deathday}
                    gender={data.gender}
                    place_of_birth={data.place_of_birth}
                    popularity={data.popularity}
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
