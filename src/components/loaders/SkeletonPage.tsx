import GridPageCards from "../ui/GridPageCards";
import SkeletonCard from "./SkeletonCard";
import { motion } from "motion/react";
import { pageVariants } from "../../animations/variants";

export default function SkeletonPage() {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="skeleton-page-settings"
    >
      {/* Breadcrumb */}
      <div className="skeleton w-40 h-4 rounded-sm bg-surface-highest"></div>

      {/* Page Heading */}
      <div className="skeleton w-70 max-w-full h-7 rounded-sm bg-surface-highest"></div>

      {/* Content */}
      <GridPageCards>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </GridPageCards>
    </motion.div>
  );
}
