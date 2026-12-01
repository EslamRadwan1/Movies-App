import { Bookmark } from "lucide-react";

type SaveBtnProps = {
  isSaved?: boolean;
  onClick?: () => void;
};

export default function SaveBtn({ isSaved, onClick }: SaveBtnProps) {
  return (
    <button
      title={isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
      aria-label={isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
      onClick={onClick}
      className={`flex items-center gap-2 p-3 border border-accent rounded-full text-accent cursor-pointer transition-all duration-300 hover:bg-accent-container hover:text-on-accent-container ${isSaved ? "bg-accent-container/80" : ""}`}
    >
      <Bookmark
        size={20}
        strokeWidth={2.5}
        fill={isSaved ? "currentColor" : "transparent"}
      />
    </button>
  );
}
