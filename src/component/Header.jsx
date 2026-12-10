import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Header() {
  return (
    <div className="bg-surface-night px-4 py-2.5 text-center">
      <p className="text-sm text-on-dark-soft">
        Get{" "}
        <span className="font-medium text-white">free hosting for your first website</span>{" "}
        as a first-time user.
        <Link
          to="/register"
          className="ml-2 inline-flex items-center gap-1 font-pixel font-semibold text-accent-banana hover:underline"
        >
          Apply now <ArrowRight size={14} />
        </Link>
      </p>
    </div>
  );
}

export default Header;
