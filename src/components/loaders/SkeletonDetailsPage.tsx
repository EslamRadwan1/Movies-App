export default function SkeletonDetailsPage() {
  return (
    <div className="skeleton-page-settings">
      <div className="mt-5 space-y-6">
        <div className="flex gap-4">
          {/* Poster */}
          <div className="skeleton relative w-30 sm:w-40 md:w-45 lg:w-57.5 aspect-2/3 shrink-0 overflow-hidden rounded-xl bg-surface-highest"></div>
          {/* Text Content */}
          <div className="space-y-4 w-full">
            {/* Title */}
            <div className="skeleton w-120 max-w-[60%] h-5 mt-1 rounded-sm bg-surface-highest"></div>
            {/* Rate & year & runtime */}
            <div className="flex items-center gap-2 sm:gap-4 w-[50%]">
              <div className="skeleton w-20 h-5 rounded-sm bg-surface-highest"></div>
              <div className="skeleton w-20 h-5 rounded-sm bg-surface-highest"></div>
              <div className="skeleton w-20 h-5 rounded-sm bg-surface-highest"></div>
            </div>
            {/* Genres */}
            <div className="skeleton w-80 max-w-[40%] h-4  rounded-sm bg-surface-highest"></div>
            {/* Overview */}
            <div className="w-[70%] my-6 space-y-2">
              <div className="skeleton w-[95%] h-5 rounded-sm bg-surface-highest"></div>
              <div className="skeleton w-[90%] h-5 rounded-sm bg-surface-highest"></div>
            </div>
            {/* Actions in >= Medium Screens */}
            <div className="hidden sm:flex sm:items-center sm:gap-2">
              <button className="skeleton bg-surface-highest flex items-center gap-2 px-20 py-5 rounded-full"></button>
              <button className="skeleton bg-surface-highest flex items-center gap-2 p-5 rounded-full "></button>
              <button className="skeleton bg-surface-highest p-5 rounded-full"></button>
            </div>
          </div>
        </div>

        {/* Actions in Mobile Screen */}
        <div className="sm:hidden flex items-center gap-2 select-none">
          <button className="skeleton bg-surface-highest flex-1 flex items-center gap-2 px-16 py-5 rounded-full"></button>
          <button className="skeleton bg-surface-highest flex items-center gap-2 p-5 rounded-full "></button>
          <button className="skeleton bg-surface-highest p-5 rounded-full"></button>
        </div>
      </div>
    </div>
  );
}
