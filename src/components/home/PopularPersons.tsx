import { UsersRound } from "lucide-react";
import Heading from "../ui/Heading";
import { useNavigate } from "react-router-dom";
import { useGetPopularPersonsQuery } from "../../services/tmdbAPI";
import Slider from "../ui/Slider";
import PersonCard from "../cards/PersonCard";
import SkeletonSlider from "../loaders/SkeletonSlider";
import SliderNotFound from "../ui/SliderNotFound";
import { useEffect, useState } from "react";

export default function PopularPersons() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetPopularPersonsQuery({
    page: page,
  });
  const navigate = useNavigate();

  const [isReFetch, setIsReFetch] = useState(false);
  const handleReFetch = () => setIsReFetch(true);

  useEffect(() => {
    if (!isReFetch) return;
    if (isReFetch) setPage(1);
    setIsReFetch(false);
  }, [isReFetch]);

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
      ) : isError ? (
        <SliderNotFound reload={handleReFetch} />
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
