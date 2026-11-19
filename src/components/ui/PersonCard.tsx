import { Eye, Heart, TrendingUp } from "lucide-react";
import type { Person } from "../../types/person";

type PersonCardProps = {
  item: Person;
};

export default function PersonCard({ item }: PersonCardProps) {
  return (
    <article className="group rounded-lg overflow-hidden cursor-pointer hover:drop-shadow-lg select-none">
      {/* Poster */}
      <div className="relative overflow-hidden">
        <img
          src={`https://image.tmdb.org/t/p/w342${item.profile_path}`}
          alt={`Poster of ${item.name}`}
          loading="lazy"
          className=" group-hover:scale-110 transition-transform duration-300"
        />

        {/* Badge */}
        {/* <span className="absolute top-2.5 left-2.5 z-2 text-[10px] font-black uppercase bg-accent text-white px-2 py-0.5 rounded"> */}
          {/* {item.known_for_department} */}
        {/* </span> */}
        {/* +18 */}
        {/* {item.adult && (
          <span className="absolute top-2.5 right-2.5 z-2 text-[10px] font-black bg-red-600 px-2 py-0.5 rounded">
            +18
          </span>
        )} */}

        {/* Show Icon */}
        <div className="invisible opacity-0 absolute top-1/2 left-1/2 -translate-1/2 z-2 bg-accent text-white size-12 grid place-items-center rounded-full transition-all duration-300 group-hover:opacity-100 group-hover:visible">
          <Eye />
        </div>

        {/* overlay */}
        <div className="invisible opacity-0 absolute top-0 inset-0 z-1 h-full bg-linear-to-t from-black/50 to-black/10  transition-all duration-300 group-hover:opacity-100 group-hover:visible"></div>
      </div>

      {/* description */}
      <div className="p-3.5 bg-surface-container">
        {/* Title */}
        <h2 className="w-full text-sm font-bold text-nowrap overflow-hidden text-ellipsis">
          {item.name}
        </h2>

        <div className="flex items-center justify-between text-[10px] sm:text-xs mt-2">
          {/* popularity */}
          <div className="flex items-center gap-1 text-accent">
            <TrendingUp size={12} fill="currentColor" />
            {item.popularity.toFixed(1) || "N/A"}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* fav */}
            <Heart
              size={12}
              fill="currentColor"
              className="text-muted-foreground/70"
            />

            {/* watch icon */}
            <Eye
              size={12}
              nonScalingStroke
              className="text-muted-foreground/70"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
