import { ChevronsDown } from "lucide-react";
import { useGetTrendingAllQuery } from "../../../services/tmdbAPI";
import GridMotion from "../../ui/GridMotion";
import SearchBar from "./SearchBar";
import hideAppLoader from "../../../utils/hideAppLoader";
import AppLoader from "../../loaders/AppLoader";
import { motion } from "motion/react";
import {
  heroContentVariants,
  heroItemVariants,
} from "../../../animations/variants";

export default function Hero() {
  const { data, isLoading, isError } = useGetTrendingAllQuery({ page: 1 });
  const imgsPath = data?.results
    .filter(
      (item) =>
        (item.media_type === "movie" || item.media_type === "tv") &&
        item.backdrop_path,
    )
    .map((item) => item.backdrop_path);
  let items = imgsPath?.map((img) => `https://image.tmdb.org/t/p/w780${img}`);

  if (isError)
    items = [
      "https://plus.unsplash.com/premium_photo-1682125771198-f7cbed7cb868?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    ];

  if (isLoading) return <AppLoader />;
  else hideAppLoader();

  return (
    <section style={{ position: "relative", width: "100%", height: "100dvh" }}>
      <GridMotion
        items={items}
        rows={8}
        aspectRatio={1.33}
        gap={16}
        radius={14}
        angle={-12}
        tilt={0}
        speed={24}
        direction="alternate"
        parallax={0.5}
        spotlight={0.6}
        dim={0.35}
        fade={0.5}
        grayscale={false}
      />

      {/* Conent */}
      <motion.div
        variants={heroContentVariants}
        initial="hidden"
        animate="visible"
        className="absolute top-1/2 left-1/2 -translate-1/2 z-2 w-full text-center space-y-5"
      >
        <motion.h1
          variants={heroItemVariants}
          className="text-4xl sm:text-5xl font-black text-charcoal"
        >
          Your Next Movie Awaits
        </motion.h1>
        <motion.p
          variants={heroItemVariants}
          className="w-[70%] mx-auto text-xs sm:text-sm text-white/80"
        >
          Search, explore, and discover the perfect movie for your next watch.
        </motion.p>
        {/* Search */}
        <SearchBar variants={heroItemVariants} />
      </motion.div>

      {/* Discover Arrow */}
      <a
        href="#trending"
        className="absolute bottom-15 left-1/2 -translate-x-1/2 z-2 text-white/60 size-15 grid place-items-center cursor-pointer transition-colors duration-300 hover:text-white"
      >
        <ChevronsDown size={32} className="animate-bounce" />
      </a>

      {/* Backdrop Overlay */}
      <div className="absolute top-0 inset-0 z-1 h-full bg-black/10 backdrop-blur-xs pointer-events-none"></div>
    </section>
  );
}
