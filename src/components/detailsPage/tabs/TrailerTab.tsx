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
            <div className="aspect-video skeleton bg-surface-highest"></div>
          </div>
        )}
        <iframe
          onLoad={() => setIsLoading(false)}
          className="aspect-video"
          src={trailerPath}
          title="YouTube video player"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </article>
  );
}
