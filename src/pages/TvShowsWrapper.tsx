import { useParams } from "react-router-dom";
import TvShows from "./TvShows";

export default function TvShowsWrapper() {
  const { category } = useParams();
  return <TvShows key={category} />;
}
