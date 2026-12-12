import type { Variants } from "motion/react";
import { motion } from "motion/react";

type BackdropProps = {
  isShown: boolean;
  zIndex?: number;
  onClick: () => void;
  variants?: Variants;
};
export default function Backdrop({
  isShown,
  zIndex = 50,
  onClick,
  variants,
}: BackdropProps) {
  return (
    <motion.div
      variants={variants}
      onClick={onClick}
      className={`fixed top-0 inset-0 h-dvh bg-black/60 backdrop-blur-sm z-${zIndex} transition-opacity duration-300 ease-in-out ${isShown ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    ></motion.div>
  );
}
