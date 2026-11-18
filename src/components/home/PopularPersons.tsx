import { UsersRound } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { useNavigate } from "react-router-dom";
import { useGetPopularPersonsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import PersonCard from "../ui/PersonCard";

export default function PopularPersons() {
  const { data, isLoading } = useGetPopularPersonsQuery({ page: 1 });
  const navigate = useNavigate();

  return (
    <section id="persons" className="section-settings">
      {/* Section Heading */}
      <SectionHeading
        icon={<UsersRound strokeWidth={2.5} />}
        title="Popular People"
        withViewBtn
        onViewBtnClick={() => navigate("/popular-people")}
      />

      {isLoading ? (
        <p>LOADING...</p>
      ) : (
        <Slider>
          {data?.results.map((item) => (
            <PersonCard key={item.id} item={item} />
          ))}
        </Slider>
      )}
    </section>
  );
}
