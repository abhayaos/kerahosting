import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { container } from "./ui.jsx";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Web Hosting", path: "/hosting" },
  { name: "Domains", path: "/domains" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Kera Hosting — home">
      <span className="flex h-8 w-8 items-center justify-center rounded-btn bg-surface-dark text-lg font-bold text-white">
        k
      </span>
      <span className="text-xl font-semibold tracking-tight text-ink">
        kera<span className="text-text-link">.</span>
      </span>
    </Link>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hairline bg-canvas">
      <nav className={container}>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? "text-ink" : "text-body hover:text-ink"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <Link to="/login" className="text-sm font-medium text-body transition-colors hover:text-ink">
              Log in
            </Link>
            <Link
              to="/register"
              className="inline-flex h-10 items-center gap-1.5 rounded-btn bg-primary px-[18px] text-sm font-medium text-white transition-colors hover:bg-primary-active"
            >
              Get started <ArrowRight size={16} />
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-ink lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-hairline py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `rounded-btn px-3 py-2.5 text-sm font-medium ${
                      isActive ? "bg-surface-strong text-ink" : "text-body hover:bg-canvas-soft"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-hairline pt-4">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-ink"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-btn bg-primary px-[18px] text-sm font-medium text-white"
                >
                  Get started <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
