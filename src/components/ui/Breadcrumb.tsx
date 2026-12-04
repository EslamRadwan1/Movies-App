import { ChevronRight, House } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const paths = pathname.split("/").slice(1, -1); // All Paths Exept last one
  const currentPath = pathname.split("/").slice(-1).join(""); // last path

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground/70 capitalize select-none">
      <House size={16} />

      {paths.map((path) => (
        <div key={path} className="flex items-center gap-2">
          <ChevronRight size={16} />
          {path.split("_").join(" ")}
        </div>
      ))}

      <div className="flex items-center gap-2 w-full overflow-hidden">
        <ChevronRight size={16} />
        <span className="text-muted-foreground/80 font-semibold overflow-hidden text-ellipsis">
          {currentPath.split("_").join(" ")}
        </span>
      </div>
    </div>
  );
}
