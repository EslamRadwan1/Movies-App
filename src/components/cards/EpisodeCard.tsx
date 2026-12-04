import { CirclePlay, Clock, Star } from "lucide-react";
import noImg from "../../assets/no-img.webp";
import { getRunTime } from "../../features/getRunTime";

type EpisodeCardProps = {
  posterPath: string;
  title: string;
  overview: string;
  rate: number;
  runtime: number;
};

export default function EpisodeCard({
  posterPath,
  title,
  overview,
  rate,
  runtime,
}: EpisodeCardProps) {
  const posterImg = posterPath
    ? `https://image.tmdb.org/t/p/w300${posterPath}`
    : noImg;
  const runTime = getRunTime(runtime);
  return (
    <div className="flex gap-1 p-2 border-b border-border">
      {/* Poster */}
      <div className="relative w-30 md:w-40 aspect-video shrink-0 rounded-sm overflow-hidden select-none">
        <img
          src={posterImg}
          alt={`${title} poster`}
          className="size-full object-cover"
        />

        {/* Play Icon */}
        <CirclePlay
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-1/2 z-2 text-[#aab5b5]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 z-1 bg-black/30" />
      </div>

      {/* Content */}
      <div className="flex-1 space-y-1 p-1">
        {/* Title */}
        <h1 title={title} className="font-bold line-clamp-1">
          {title}
        </h1>

        {/* Overview */}
        <p
          title={overview}
          className="text-sm text-muted-foreground line-clamp-2"
        >
          {overview}
        </p>

        {/* Rate & Runtime */}
        <div className="flex items-center justify-between mt-2">
          {/* Rate */}
          <div
            aria-label="Rate"
            className="flex items-center gap-1 text-xs text-yellow-600 dark:text-yellow-400"
          >
            <Star size={13} fill="currentColor" aria-hidden="true" />
            <span>{rate.toFixed(1) || "N/A"}</span>
          </div>
          {/* Runtime */}
          <div
            aria-label="Runtime"
            className="flex items-center gap-1 text-xs text-muted-foreground"
          >
            <Clock size={13} aria-hidden="true" />
            <span>{runTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
