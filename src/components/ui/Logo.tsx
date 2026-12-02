import { Clapperboard } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex text-3xl font-fuzzy font-black h-full select-none"
      aria-label="Logo Name"
    >
      <Clapperboard size={30} className="text-primary mr-2" />
      <span className="text-primary">Cema</span>
      <span className="text-charcoal-muted">Way</span>
    </Link>
  );
}
