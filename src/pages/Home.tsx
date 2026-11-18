import Hero from "../components/home/hero/Hero";
import Movies from "../components/home/Movies";
import TrendingNow from "../components/home/TrendingNow";
import TvShows from "../components/home/TvShows";

export default function Home() {
  return (
    <>
      <Hero />
      <TrendingNow />
      <Movies />
      <TvShows />
    </>
  );
}
