import SkeletonCard from "./SkeletonCard";

export default function SkeletonSlider() {
  return (
    <div className="flex items-center gap-4 sm:gap-5 w-full overflow-hidden">
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
      <div>
        <SkeletonCard />
      </div>
    </div>
  );
}
