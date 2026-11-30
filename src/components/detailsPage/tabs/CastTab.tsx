import type { Person } from "../../../types/person";
import noImg from "../../../assets/no-img.webp";
import { useNavigate } from "react-router-dom";

type CastTabProps = {
  cast: Person[];
};

export default function CastTab({ cast }: CastTabProps) {
  const navigate = useNavigate();

  if (!cast || cast.length === 0)
    return (
      <p className="text-center text-muted-foreground p-4">
        No cast available to show.
      </p>
    );

  return (
    <article className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4">
      {cast.map((actor) => (
        <div
          key={actor.id}
          onClick={() => navigate(`/person/popular/details/${actor.id}`)}
          className="group cursor-pointer"
        >
          {/* Actor Image */}
          <div className="size-27 rounded-full overflow-hidden mx-auto bg-surface-highest outline-2 outline-transparent select-none transition-all duration-300 group-hover:outline-accent">
            <img
              src={
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/h632${actor.profile_path}`
                  : noImg
              }
              alt={`${actor.name} Image`}
              className="size-full object-cover"
            />
          </div>
          {/* Actor Name & Character Name */}
          <div className="mt-3 text-xs text-center">
            <p title={actor.name} className="font-bold line-clamp-1">
              {actor.name}
            </p>
            <span
              title={
                actor.character ||
                (actor.roles
                  ? actor.roles[0].character || "Unknown"
                  : "Unknown")
              }
              className="text-[11px] text-muted-foreground line-clamp-1"
            >
              {actor.character ||
                (actor.roles
                  ? actor.roles[0].character || "Unknown"
                  : "Unknown")}
            </span>
          </div>
        </div>
      ))}
    </article>
  );
}
