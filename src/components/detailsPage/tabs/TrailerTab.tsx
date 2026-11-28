import { useState } from "react";
import type { TrailerType } from "../../../types/trailer";

type TrailerTabProps = {
  trailer?: TrailerType;
};

export default function TrailerTab({ trailer }: TrailerTabProps) {
  const [isLoading, setIsLoading] = useState(true);
  const trailerPath = `https://www.${trailer?.site}.com/embed/${trailer?.key}`;

  return (
    <article>
      <h3 className="font-bold mb-3">#{trailer?.name}</h3>
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 ">
            <div className="aspect-video bg-muted-foreground relative before:absolute before:top-1/2 before:left-1/2 before:-translate-1/2 before:size-10 before:rounded-full before:border-5 before:border-l-transparent before:border-white before:content-[''] before:animate-spin"></div>
          </div>
        )}
        <iframe
          onLoad={() => setIsLoading(false)}
          className="aspect-video"
          src={trailerPath}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </article>
  );
}
