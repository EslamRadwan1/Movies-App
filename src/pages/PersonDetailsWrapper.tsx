import { useParams } from "react-router-dom";
import PersonDetails from "./PersonDetails";

export default function PersonDetailsWrapper() {
  const { person_id } = useParams();
  return <PersonDetails key={person_id} />;
}
