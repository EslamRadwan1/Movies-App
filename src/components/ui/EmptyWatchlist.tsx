import { useNavigate } from "react-router-dom";
import img from "../../assets/emptywatchlist.svg";

export default function EmptyWatchlist() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center gap-6 justify-center mt-9 text-muted-foreground">
      <img
        src={img}
        alt="Empty Watchlist "
        className="w-120 max-w-full"
      />
      <p className="w-140 max-w-full font-fuzzy font-bold text-sm text-center text-muted-foreground/60">
        Your watchlist is empty. Add movies, TV shows, and people to your
        watchlist to keep track of what you want to watch or follow.
      </p>
      <button
        onClick={() => navigate("/")}
        className="font-fuzzy px-5 py-2.5 text-muted-foreground/80 font-semibold border border-border-strong rounded cursor-pointer select-none"
      >
        Explore Movies & TV Shows
      </button>
    </div>
  );
}
