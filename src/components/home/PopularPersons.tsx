import { UsersRound } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetPopularPersonsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import PersonCard from "../ui/PersonCard";
import SkeletonSlider from "../loaders/SkeletonSlider";

export default function PopularPersons() {
  const { data, isLoading } = useGetPopularPersonsQuery({ page: 1 });
  const navigate = useNavigate();

  return (
    <section id="persons" className="section-settings">
      {/* Section Heading */}
      <Heading
        icon={<UsersRound strokeWidth={2.5} />}
        title="Popular People"
        withViewBtn
        onViewBtnClick={() => navigate("/person/popular")}
      />

      {isLoading ? (
        <SkeletonSlider />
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
