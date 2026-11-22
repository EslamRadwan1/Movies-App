import { RotateCcw } from "lucide-react";

export default function SliderNotFound({ reload }: { reload: () => void }) {
  return (
    <div className="grid place-items-center px-15 py-5 rounded-md bg-muted-foreground/10 text-muted-foreground">
      <p>Something went wrong</p>
      <button
        onClick={reload}
        className="flex items-center gap-1 px-2 py-1 mt-2 rounded-md bg-muted-foreground/20 cursor-pointer select-none transition-all duration-300 hover:bg-muted-foreground/30"
      >
        reload <RotateCcw size={16} />
      </button>
    </div>
  );
}
