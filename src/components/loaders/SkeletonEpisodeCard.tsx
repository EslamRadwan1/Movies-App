export default function SkeletonEpisodeCard() {
  return (
    <div className="flex gap-1 p-2 border-b border-border">
      {/* Poster */}
      <div className="skeleton relative w-30 sm:w-40 aspect-video shrink-0 overflow-hidden rounded-sm bg-surface-highest"></div>

      {/* Content */}
      <div className="flex-1 space-y-1 p-1">
        {/* Title */}
        <div className="skeleton w-45 max-w-[70%] h-5 bg-surface-highest"></div>

        {/* Overview */}
        <p className="skeleton w-full h-3 bg-surface-highest mt-2"></p>
        <p className="skeleton w-[90%] h-3 bg-surface-highest"></p>

        {/* Rate & Runtime */}
        <div className="flex items-center justify-between mt-3">
          {/* Rate */}
          <div className="skeleton w-11 h-3 bg-surface-highest"></div>
          {/* Runtime */}
          <div className="skeleton w-14 h-3 bg-surface-highest"></div>
        </div>
      </div>
    </div>
  );
}
