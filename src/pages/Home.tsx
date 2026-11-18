import Hero from "../components/home/hero/Hero";
import Movies from "../components/home/Movies";
import TopRatedFilms from "../components/home/TopRatedFilms";
import TopRatedTvShows from "../components/home/TopRatedTvShows";
import TrendingNow from "../components/home/TrendingNow";
import TvShows from "../components/home/TvShows";
import ComingSoon from "../components/home/ComingSoon";
import PopularPersons from "../components/home/PopularPersons";

export default function Home() {
  return (
    <>
      <Hero />
      <TrendingNow />
      <Movies />
      <TvShows />
      <TopRatedFilms />
      <TopRatedTvShows />
      <ComingSoon />
      <PopularPersons />
    </>
  );
}
