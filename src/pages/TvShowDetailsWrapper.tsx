import { useParams } from "react-router-dom";
import TvShowDetails from "./TvShowDetails";

export default function TvShowDetailsWrapper() {
  const { series_id } = useParams();
  return <TvShowDetails key={series_id} />;
}
