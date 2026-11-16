import { ChevronsDown } from "lucide-react";
import { useGetTrendingAllQuery } from "../../../services/tmdbAPI";
import GridMotion from "../../ui/GridMotion";
import SearchBar from "./SearchBar";

export default function Hero() {
  const { data, isLoading } = useGetTrendingAllQuery();
  const imgs = data?.results.map(
    (item) => item.backdrop_path || item.profile_path,
  );
  const items = imgs?.map((img) => `https://image.tmdb.org/t/p/original${img}`);


  if (isLoading) return <p>LOADING....</p>;

  return (
    <>
      <div style={{ position: "relative", width: "100%", height: "100dvh" }}>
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
        <div className="absolute top-1/2 left-1/2 -translate-1/2 z-5 text-center space-y-5 w-full">
          <h1 className="text-4xl sm:text-5xl font-black text-charcoal">
            Your Next Movie Awaits
          </h1>
          <p className="w-[70%] mx-auto text-xs sm:text-sm text-white/80">
            Search, explore, and find the perfect movie for your next watch
          </p>
          {/* Search */}
          <SearchBar />
        </div>

        {/* Discover Arrow */}
        <a
          href="#"
          className="absolute bottom-15 left-1/2 -translate-x-1/2 z-5 text-muted-foreground/60 size-15 grid place-items-center cursor-pointer"
        >
          <ChevronsDown size={32} className="animate-bounce" />
        </a>

        {/* Backdrop Overlay */}
        <div className="absolute top-0 inset-0 h-full bg-black/10 backdrop-blur-xs pointer-events-none"></div>
      </div>
    </>
  );
}
