import { useParams } from "react-router-dom";
import SearchPage from "./SearchPage";

export default function SearchPageWrapper() {
  const { searchFor } = useParams();
  return <SearchPage key={searchFor} />;
}
