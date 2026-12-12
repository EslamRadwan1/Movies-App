import { useNavigate } from "react-router-dom";
import FuzzyText from "../components/ui/FuzzyText";
import { motion } from "motion/react";
import { pageVariants } from "../animations/variants";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="page-settings mt-0 h-dvh flex flex-col items-center justify-center text-muted-foreground"
    >
      <FuzzyText
        colorSplit={1}
        trigger="hover"
        direction="horizontal"
        baseIntensity={0.2}
        hoverIntensity={0.5}
        fuzzRange={30}
        sliceSize={1}
        fps={60}
        transitionDuration={0}
        intro
        introDuration={1400}
        letterSpacing={0}
        enableHover
        clickEffect={true}
        glitchMode={true}
        glitchInterval={2000}
        glitchDuration={200}
        fontFamily="Sora"
        fontSize={120}
      >
        404
      </FuzzyText>
      <FuzzyText
        colorSplit={0}
        trigger="hover"
        direction="horizontal"
        baseIntensity={0.2}
        hoverIntensity={0.5}
        fuzzRange={30}
        sliceSize={1}
        fps={60}
        transitionDuration={0}
        intro
        introDuration={1400}
        letterSpacing={-8}
        enableHover
        clickEffect={true}
        glitchMode={false}
        glitchInterval={2000}
        glitchDuration={200}
        fontFamily="Fuzzy Bubbles"
        fontSize={60}
        className="-mt-4 mb-9"
      >
        not found
      </FuzzyText>
      <p className="font-fuzzy font-bold text-sm text-center text-muted-foreground/60">
        The page you are looking for was moved, removed, renamed or might never
        existed.
      </p>
      <button
        onClick={() => navigate("/")}
        className="font-fuzzy px-5 py-2.5 text-muted-foreground/80 font-semibold border border-border-strong rounded cursor-pointer select-none"
      >
        Take Me Home
      </button>
    </motion.div>
  );
}
