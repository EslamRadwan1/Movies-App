export default function SkeletonSearchCard() {
  return (
    <div className="flex gap-1 p-2 border-b border-border">
      {/* Poster */}
      <div className="skeleton relative w-12 aspect-2/3 shrink-0 overflow-hidden rounded-sm bg-surface-highest"></div>

      {/* Content */}
      <div className="flex-1 space-y-1 p-1">
        {/* Title */}
        <div className="skeleton w-45 max-w-[70%] h-5 bg-surface-highest"></div>

        {/* Rate & year & media type */}
        <div className="flex items-center gap-2 mt-3">
          {/* media type */}
          <div className="skeleton w-8 h-3 bg-surface-highest"></div>
          {/* year */}
          <div className="skeleton w-11 h-3 bg-surface-highest"></div>
          {/* Rate */}
          <div className="skeleton w-10 h-3 bg-surface-highest"></div>
        </div>
      </div>
    </div>
  );
}
