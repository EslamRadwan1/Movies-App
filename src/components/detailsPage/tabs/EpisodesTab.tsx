import { useState } from "react";
import Select from "../../ui/Select";
import type { Season } from "../../../types/tvShow";
import { useGetTvShowEpisodesBySeasonQuery } from "../../../services/tmdbAPI";
import { useParams } from "react-router-dom";
import EpisodeCard from "../../cards/EpisodeCard";
import SkeletonEpisodeCard from "../../loaders/SkeletonEpisodeCard";

type EpisodesTabProps = {
  seasons: Season[];
};

export default function EpisodesTab({ seasons }: EpisodesTabProps) {
  const { series_id } = useParams();
  const seriesId = Number(series_id);
  const [activeSeason, setActiveSeason] = useState(1);
  const changeActiveSeason = (seasonNum: number) => setActiveSeason(seasonNum);

  const { data, isLoading } = useGetTvShowEpisodesBySeasonQuery({
    series_id: seriesId,
    season_number: activeSeason,
  });

  const seasonNames = seasons
    .filter((s) => s.season_number > 0)
    .map((s) => `Season ${s.season_number}`);

  return (
    <article className="flex flex-col gap-4">
      <div className="flex items-end justify-between">
        {/* Seasons */}
        <Select
          options={seasonNames}
          selected={activeSeason}
          changeTheSelect={changeActiveSeason}
        />

        <p className="font-bold">Episodes : {data?.episodes.length || 0}</p>
      </div>

      {/* Episodes */}
      <div
        key={activeSeason}
        className="max-h-100 overflow-auto rounded-sm bg-surface-muted scrollbar-none"
      >
        {isLoading ? (
          <div>
            <SkeletonEpisodeCard />
            <SkeletonEpisodeCard />
            <SkeletonEpisodeCard />
          </div>
        ) : (
          data?.episodes.map((episode) => (
            <EpisodeCard
              key={episode.id}
              posterPath={episode.still_path}
              title={episode.name}
              overview={episode.overview}
              rate={episode.vote_average}
              runtime={episode.runtime}
            />
          ))
        )}
      </div>
    </article>
  );
}
