import { motion } from "motion/react";
import { fadeUpVariants } from "../../animations/variants";

type HeadingProps = {
  icon: React.ReactNode;
  title: string;
  withViewBtn?: boolean;
  onViewBtnClick?: () => void;
};

export default function Heading({
  icon,
  title,
  withViewBtn = false,
  onViewBtnClick,
}: HeadingProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "all" }}
      className="flex items-center justify-between mb-5"
    >
      <div title={title} className="flex items-center gap-3 shrink-0 flex-1">
        {/* icon */}
        {icon}
        {/* title */}
        <h2 className="text-xl font-bold mt-1 capitalize line-clamp-1">
          {title}
        </h2>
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
    </motion.div>
  );
}
