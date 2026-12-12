import { Ban } from "lucide-react";

type NoResultsProps = {
  message: string;
};

export default function NoResults({ message }: NoResultsProps) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center text-muted-foreground">
      <Ban size={30} className="text-muted-foreground/50" />
      <p className="line-clamp-1">{message}</p>
    </div>
  );
}
