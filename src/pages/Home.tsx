import Hero from "../components/home/hero/Hero";
import Movies from "../components/home/Movies";
import TrendingNow from "../components/home/TrendingNow";

export default function Home() {
  return (
    <>
      <Hero />
      <TrendingNow />
      <Movies />
    </>
  );
}
