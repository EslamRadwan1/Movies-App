import {
  Bookmark,
  CalendarDays,
  Clock,
  ImagePlay,
  Mars,
  NonBinary,
  Play,
  Share2,
  Star,
  TrendingUp,
  Tv,
  Venus,
} from "lucide-react";
import noImg from "../../assets/no-img.webp";
import { getRunTime } from "../../features/getRunTime";

type HeroProps = {
  backdropPath: string | null;
  title: string;
  posterPath: string | null;
  rate?: number;
  releaseDate?: string;
  runtime?: number;
  seasons?: number;
  genres?: { id: number; name: string }[];
  overview: string;
  department?: string;
  popularity?: number;
  gender?: number;
  isPerson?: boolean;
  handleWatchTrailerClick: () => void;
};

export default function Hero({
  backdropPath,
  posterPath,
  title,
  rate,
  releaseDate,
  runtime,
  seasons,
  genres,
  overview,
  department,
  popularity,
  gender,
  isPerson,
  handleWatchTrailerClick,
}: HeroProps) {
  const backgroundImg = backdropPath
    ? `https://image.tmdb.org/t/p/original${backdropPath}`
    : noImg;

  const posterImg = posterPath
    ? `https://image.tmdb.org/t/p/w342${posterPath}`
    : noImg;
  const year = releaseDate?.split("-")[0];
  const runTime = getRunTime(runtime);
  const genderName = gender === 1 ? "Female" : gender === 2 ? "Male" : "Other";

  return (
    <section>
      {/* Hero Background */}
      <div className="relative min-h-150 lg:min-h-162.5 overflow-hidden bg-surface-highest">
        <img
          src={backgroundImg}
          alt={`Background For ${title}`}
          className="absolute inset-0 size-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-background to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="section-settings absolute inset-0 h-fit top-50 z-10 space-y-6">
        <div className="flex gap-4">
          {/* Poster */}
          <div className="relative w-30 sm:w-40 md:w-45 lg:w-57.5 aspect-2/3 shrink-0 overflow-hidden rounded-xl shadow-xl bg-surface-highest select-none">
            <img
              src={posterImg}
              alt={`${title} poster`}
              className="size-full object-cover"
            />
          </div>
          {/* Text Content */}
          <div className="space-y-4">
            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-bold" aria-label="Title">
              {title}
            </h1>
            {/* Rate & year & runtime */}
            <div className="flex flex-wrap items-center gap-2 gap-y-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground divide-x divide-border-strong">
              {/* rate */}
              {(rate || rate === 0) && (
                <div
                  aria-label="Rate"
                  className="flex gap-2 pr-2 sm:pr-4 text-yellow-600 dark:text-yellow-400"
                >
                  <Star size={16} fill="currentColor" aria-hidden="true" />
                  <span>{rate?.toFixed(1) ?? "N/A"}</span>
                </div>
              )}
              {/* popularity */}
              {(popularity || popularity === 0) && (
                <div
                  aria-label="Popularity"
                  className="flex gap-2 pr-2 sm:pr-4 text-accent"
                >
                  <TrendingUp
                    size={16}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                  <span>{popularity?.toFixed(1) || "N/A"}</span>
                </div>
              )}
              {/* Release Year */}
              {releaseDate && (
                <div
                  aria-label="Release Year"
                  className="flex gap-2 pr-2 sm:pr-4"
                >
                  <CalendarDays size={16} aria-hidden="true" />
                  <span>{year}</span>
                </div>
              )}
              {/* Gender */}
              {(gender || gender === 0) && (
                <div aria-label="Gender" className="flex gap-2 pr-2 sm:pr-4">
                  {gender === 1 ? (
                    <Venus size={16} aria-hidden="true" />
                  ) : gender === 2 ? (
                    <Mars size={16} aria-hidden="true" />
                  ) : (
                    <NonBinary size={16} aria-hidden="true" />
                  )}
                  <span>{genderName}</span>
                </div>
              )}
              {/* Runtime */}
              {(runtime || runtime === 0) && (
                <div aria-label="Runtime" className="flex gap-2">
                  <Clock size={16} aria-hidden="true" />
                  <span>{runTime}</span>
                </div>
              )}
              {/* Seasons */}
              {(seasons || seasons === 0) && (
                <div aria-label="Seasons" className="flex gap-2">
                  <Tv size={16} aria-hidden="true" />
                  <span>{seasons} Seasons</span>
                </div>
              )}
            </div>
            {/* Genres */}
            {genres && (
              <div className="flex items-center flex-wrap gap-1 text-muted-foreground">
                {genres.map((genre) => (
                  <p
                    key={genre.id}
                    className="w-fit py-1.5 px-2.5 text-xs bg-black/5 border border-border rounded-full"
                  >
                    {genre.name}
                  </p>
                ))}
              </div>
            )}
            {/* Department */}
            {department && (
              <p
                key={department}
                className="w-fit py-1.5 px-2.5 text-xs bg-black/5 border text-muted-foreground border-border rounded-full"
              >
                {department}
              </p>
            )}
            {/* Overview */}
            <p className="hidden sm:line-clamp-2 md:line-clamp-3 my-6 text-muted-foreground w-full sm:w-[80%]">
              {overview}
            </p>
            {/* Actions in >= Medium Screens */}
            <div className="hidden sm:flex sm:items-center sm:gap-2 select-none">
              <button
                aria-label="Watch Trailer"
                onClick={handleWatchTrailerClick}
                className="flex items-center gap-2 px-4 py-3 border border-accent rounded-full text-on-accent-container text-sm font-semibold bg-accent-container cursor-pointer transition-all duration-300 hover:bg-accent"
              >
                <Play size={20} fill="currentColor" aria-hidden="true" />
                Watch Trailer
              </button>
              <button
                aria-label="Add to Watchlist"
                className="flex items-center gap-2 p-3 border border-accent rounded-full text-accent cursor-pointer transition-all duration-300 hover:bg-accent-container hover:text-on-accent-container"
              >
                <Bookmark size={20} strokeWidth={2.5} />
              </button>
              <button
                aria-label="Copy Link"
                className="p-3 border border-accent rounded-full text-accent cursor-pointer transition-all duration-300 hover:bg-accent-container hover:text-on-accent-container"
              >
                <Share2 size={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Actions in Mobile Screen */}
        <div className="sm:hidden flex items-center gap-2 select-none">
          <button
            aria-label="Watch Trailer"
            onClick={handleWatchTrailerClick}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-accent rounded-full text-on-accent-container text-sm font-semibold bg-accent-container cursor-pointer transition-all duration-300 hover:bg-accent"
          >
            {isPerson ? (
              <>
                <ImagePlay size={20} aria-hidden="true" />
                Show Gallery
              </>
            ) : (
              <>
                <Play size={20} fill="currentColor" aria-hidden="true" />
                Watch Trailer
              </>
            )}
          </button>
          <button
            aria-label="Add to Watchlist"
            className="flex items-center gap-2 p-3 border border-accent rounded-full text-accent cursor-pointer transition-all duration-300 hover:bg-accent-container hover:text-on-accent-container"
          >
            <Bookmark size={20} strokeWidth={2.5} />
          </button>
          <button
            aria-label="Copy Link"
            className="p-3 border border-accent rounded-full text-accent cursor-pointer transition-all duration-300 hover:bg-accent-container hover:text-on-accent-container"
          >
            <Share2 size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
