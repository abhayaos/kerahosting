import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Zap, ShieldCheck, DatabaseBackup, Mail, Globe2, RefreshCw, ArrowRight } from "lucide-react";
import {
  container, SectionHeading, PageHero, BillingToggle, PricingGrid,
  FaqAccordion, CtaBand,
} from "../component/ui.jsx";
import { faqs } from "../data/site.js";

const included = [
  { icon: Zap, title: "NVMe + CDN speed", text: "NVMe storage and HTTP/3 on every plan. Growth and Pro add a global CDN so visitors load fast anywhere." },
  { icon: ShieldCheck, title: "Free SSL, always", text: "Let's Encrypt certificates installed and renewed automatically. HTTPS from day one, no plugin wrangling." },
  { icon: DatabaseBackup, title: "Automatic backups", text: "Weekly on Starter, daily on Growth and Pro. Restore any backup in one click from your dashboard." },
  { icon: Mail, title: "Email at your domain", text: "Professional inboxes with webmail and spam filtering. 5 accounts on Starter, unlimited on Growth and Pro." },
  { icon: Globe2, title: "One-click installs", text: "WordPress and popular apps in a couple of clicks — plus staging on Growth and Pro for safe testing." },
  { icon: RefreshCw, title: "Free migration", text: "Coming from cPanel or another host? We'll move your site, database, and email free of charge." },
];

const stack = [
  ["Storage", "NVMe SSD"],
  ["Web server", "LiteSpeed (HTTP/3)"],
  ["PHP", "8.1 – 8.3 selectable"],
  ["Databases", "MySQL / MariaDB · PostgreSQL (Pro)"],
  ["Runtime", "Node.js (Pro) · Python WSGI"],
  ["SSL", "Let's Encrypt — free, auto-renewed"],
  ["Location", "SG / IN region · CDN worldwide"],
  ["Backups", "Weekly – daily, 30-day retention"],
];

function Hosting() {
  const [billing, setBilling] = useState("yearly");
  return (
    <>
      <PageHero
        badge="Web hosting"
        title="Hosting that feels effortless"
        lead="Fast NVMe servers, free SSL, daily backups, and a dashboard your whole team can understand — in English or Nepali."
      />

      {/* Included grid */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Included in every plan"
            title="No add-ons required"
            lead="The essentials other hosts charge extra for are simply part of Kera."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((f) => (
              <div key={f.title} className="border-2 border-hairline-strong bg-canvas p-6 shadow-card-hover transition-transform duration-200 hover:-translate-y-1 hover:shadow-pixel">
                <span className="flex h-10 w-10 items-center justify-center bg-accent-banana border-2 border-ink text-ink"><f.icon size={19} /></span>
                <h3 className="mt-4 font-sans text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack — dark code-style table */}
      <section className="border-y-2 border-ink bg-canvas-soft py-24">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
          <div>
            <h2 className="display-lg text-ink">Under the hood</h2>
            <p className="mt-4 max-w-lg text-base leading-6 text-body">
              Modern, boring-in-a-good-way infrastructure: LiteSpeed with HTTP/3,
              NVMe-backed storage, and managed updates. You bring the site,
              we bring the reliability.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {["99.9% uptime SLA on every plan", "DDoS protection included, not upsold", "Mail, DNS, and databases managed in one dashboard"].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] text-body">
                  <Check size={17} className="mt-0.5 shrink-0 text-ink" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden border-2 border-ink bg-surface-dark font-mono text-[13px] shadow-pixel-banana">
            <p className="border-b border-surface-dark-elevated px-5 py-3.5 text-white">stack.config — kera</p>
            <dl className="divide-y divide-surface-dark-elevated">
              {stack.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 px-5 py-3">
                  <dt className="text-on-dark-soft">{k}</dt>
                  <dd className="text-right text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Plans"
            title="Pick your starting point"
            lead="Upgrade later in one click. Yearly billing saves about 20% on every plan."
          />
          <div className="mt-8 text-center">
            <BillingToggle billing={billing} setBilling={setBilling} />
          </div>
          <div className="mt-10">
            <PricingGrid billing={billing} />
          </div>
          <p className="mt-8 text-center text-sm text-body">
            Need a comparison?{" "}
            <Link to="/pricing" className="font-medium text-text-link hover:underline">See the full feature table <ArrowRight size={13} className="inline" /></Link>
          </p>
        </div>
      </section>

      <section className="border-t border-hairline py-24">
        <div className={container}>
          <SectionHeading eyebrow="FAQ" title="Hosting questions" />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Your site could be live today"
        lead="Free migration and free SSL on every plan, with no setup fee."
        secondary={{ to: "/domains", label: "Find a domain" }}
      />
    </>
  );
}

export default Hosting;
