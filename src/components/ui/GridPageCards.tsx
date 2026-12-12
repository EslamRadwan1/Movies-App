import { motion } from "motion/react";
import { staggerContainerVariants } from "../../animations/variants";

type GridPageCardsProps = {
  children: React.ReactNode;
};

export default function GridPageCards({ children }: GridPageCardsProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-2.5"
    >
      {children}
    </motion.div>
  );
}
