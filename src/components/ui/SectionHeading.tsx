type SectionHeadingProps = {
  icon: React.ReactNode;
  title: string;
  withViewBtn?: boolean;
  onViewBtnClick?: () => void;
};

export default function SectionHeading({
  icon,
  title,
  withViewBtn,
  onViewBtnClick,
}: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3 shrink-0">
        {/* icon */}
        {icon}
        {/* title */}
        <h2 className="text-xl font-bold mt-1">{title}</h2>
      </div>
      {/* Btn */}
      {withViewBtn && (
        <button
          onClick={onViewBtnClick}
          className="px-4 py-2.5 text-sm font-semibold text-primary underline cursor-pointer"
        >
          View All
        </button>
      )}
    </div>
  );
}
