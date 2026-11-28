import { useParams } from "react-router-dom";
import Movies from "./Movies";

export default function MoviesWrapper() {
  const { category } = useParams();
  return <Movies key={category} />;
}
