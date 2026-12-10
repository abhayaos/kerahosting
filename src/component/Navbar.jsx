import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight, Sun, Moon } from "lucide-react";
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
    <Link to="/" className="flex items-center gap-2.5" aria-label="Kera Hosting — home">
      <img
        src="/logo-mark.jpeg"
        alt="Kera Hosting pixel banana logo"
        className="pixelated animate-floaty h-10 w-10 shrink-0 border-2 border-ink object-cover"
        width="40"
        height="40"
      />
      <span className="font-pixel text-[22px] leading-none font-semibold tracking-[0.28px] text-ink uppercase">
        Kera<span className="text-text-link"> Hosting</span>
      </span>
    </Link>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : true
  );

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("kera-theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-canvas text-ink shadow-pixel-sm transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-ink bg-canvas">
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
                    isActive ? "text-ink underline decoration-accent-banana decoration-[3px] underline-offset-4" : "text-body hover:text-ink"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <ThemeToggle />
            <Link to="/login" className="text-sm font-medium text-body transition-colors hover:text-ink">
              Log in
            </Link>
            <Link
              to="/register"
              className="inline-flex h-10 items-center gap-1.5 border-2 border-primary bg-primary px-4 font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Get started <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-canvas text-ink shadow-pixel-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="border-t-2 border-ink py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `border-2 px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "border-ink bg-accent-banana text-ink"
                        : "border-transparent text-body hover:bg-canvas-soft"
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
                  className="inline-flex h-11 items-center justify-center gap-1.5 border-2 border-primary bg-primary px-[18px] font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm"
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
