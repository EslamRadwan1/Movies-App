export default function SkeletonCard() {
  return (
    <article className="rounded-lg overflow-hidden">
      {/* Poster */}
      <div className="skeleton relative aspect-2/3 overflow-hidden bg-surface-highest"></div>

      {/* description */}
      <div className="p-3.5 bg-surface-container">
        {/* Title */}
        <div className="skeleton w-full h-5 rounded-sm bg-surface-highest"></div>

        <div className="skeleton flex items-center justify-between gap-2 mt-2">
          {/* year */}
          <div className="skeleton w-14 h-3.5 rounded-sm bg-surface-highest"></div>

          {/* rate & fav */}
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="skeleton w-8 h-3.5 rounded-sm bg-surface-highest"></div>
            <div className="skeleton w-8 h-3.5 rounded-sm bg-surface-highest"></div>
          </div>
        </div>
      </div>
    </article>
  );
}
