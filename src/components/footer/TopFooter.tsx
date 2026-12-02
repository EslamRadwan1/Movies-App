import { Link } from "react-router-dom";
import backdropImg from "../../assets/backdrop-footer.webp";

export default function TopFooter() {
  return (
    <div className="relative -mt-40 mb-8 overflow-hidden">
      <img
        src={backdropImg}
        alt={`Backdrop footer`}
        className="absolute inset-0 size-full object-cover object-bottom grayscale"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#1f2029] to-transparent" />

      {/* Backdrop Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative px-6 py-12 space-y-2 text-center text-[#f1f4f3] font-fuzzy">
        {/* Headline */}
        <h4 className="text-xl md:text-4xl font-bold">
          Find Your Next Favorite Story
        </h4>
        {/* Description */}
        <p className="w-75 md:w-full mx-auto text-sm md:text-[16px] text-[#aab5b5]">
          Explore movies, TV shows, and trending titles all in one place.
        </p>
        {/* CTA */}
        <div className="flex items-center gap-4 mt-5 mx-auto w-fit text-sm md:text-[16px]">
          <Link
            to="/movies"
            className="bg-[#344955] px-4 py-2 rounded cursor-pointer select-none transition-all duration-300 hover:bg-accent"
          >
            Explore Movies
          </Link>
          <Link
            to="/trending"
            className="bg-gray-600 px-4 py-2 rounded cursor-pointer select-none transition-all duration-300 hover:bg-accent"
          >
            Trending
          </Link>
        </div>
      </div>
    </div>
  );
}
