import { Clapperboard } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center text-2xl font-black h-full space-x-1 select-none"
      aria-label="Logo Name"
    >
      <Clapperboard size={26} className="text-primary mr-2" />
      <span className="text-primary">Cema</span>
      <span className="text-charcoal-muted">way</span>
    </Link>
  );
}
