import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { site } from "../data/site.js";
import { container, RainbowRule } from "./ui.jsx";

const columns = [
  {
    title: "Hosting",
    links: [
      { label: "Web Hosting", to: "/hosting" },
      { label: "Pricing", to: "/pricing" },
      { label: "Domains", to: "/domains" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", to: "/login" },
      { label: "Get started", to: "/register" },
    ],
  },
];

function Footer() {
  return (
    <footer className="bg-canvas">
      <RainbowRule />
      <div className="border-t-2 border-ink">
        <div className={`${container} grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
          <div>
            <Link to="/" aria-label="Kera Hosting — home" className="inline-block">
              <img
                src="/kerahosting.jpeg"
                alt="Kera Hosting — pixel banana logo"
                className="pixelated h-36 w-36 border-2 border-ink object-cover shadow-pixel"
                width="144"
                height="144"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-5 text-body">
              Fast, affordable hosting and domains — built in Nepal for everyone
              putting their ideas on the web.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-body">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-ink">
                <Mail size={15} /> {site.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} /> {site.location}
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-pixel text-sm font-semibold tracking-[0.28px] text-ink uppercase">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-body transition-colors hover:text-ink hover:underline hover:decoration-accent-banana hover:decoration-2 hover:underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-hairline">
          <div className={`${container} flex flex-col items-center justify-between gap-2 py-6 text-[13px] text-muted sm:flex-row`}>
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>Simple pricing. Reliable hosting. Built for everyone.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
