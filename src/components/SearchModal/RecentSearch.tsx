import { RotateCcwClock, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import NoResults from "./NoResults";
import { removeFromSearchHistory } from "../../features/SearchHistory/searchHistorySlice";

type RecentSearchProps = {
  onItemClick: (item: string) => void;
};

export default function RecentSearch({ onItemClick }: RecentSearchProps) {
  const dispatch = useAppDispatch();
  const searchHistoryItems = useAppSelector((state) => state.searchHistory);
  const removeItem = (item: string) => dispatch(removeFromSearchHistory(item));

  return (
    <div>
      {searchHistoryItems.length > 0 ? (
        <>
          <h4 className="flex items-center gap-2 pt-6 pb-4 px-6 text-xl font-bold">
            <RotateCcwClock />
            Recent Search
          </h4>
          <ul>
            {searchHistoryItems.map((item, index) => (
              <li
                key={item + index}
                className="flex items-center justify-between  border-y border-border/50 bg-surface-high/80 cursor-pointer select-none transition-colors duration-200 hover:bg-surface-container"
              >
                <button
                  type="button"
                  onClick={() => onItemClick(item)}
                  className="flex-1 flex items-center gap-3 px-6 py-4 text-muted-foreground text-left overflow-hidden text-ellipsis cursor-pointer"
                >
                  <RotateCcwClock size={20} className="shrink-0" />
                  {item}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${item} from recent searches`}
                  onClick={() => removeItem(item)}
                  className=" p-4 text-muted-foreground cursor-pointer transition-colors duration-200 hover:text-foreground"
                >
                  <X size={20} className="shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <NoResults message="No recent searches" />
      )}
    </div>
  );
}
