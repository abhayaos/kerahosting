import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, Check, Zap, ShieldCheck, DatabaseBackup, Globe2, Mail,
  LifeBuoy, Search, Lock, Server, Activity, Rocket, Terminal,
} from "lucide-react";
import {
  container, Badge, PrimaryLink, SecondaryLink, SectionHeading,
  BillingToggle, PricingGrid, FaqAccordion, CtaBand, RainbowRule,
} from "../component/ui.jsx";
import { stats, tlds, faqs, testimonials, formatNPR } from "../data/site.js";

/* ---------------------------------- Hero mockup ---------------------------------- */

function DashboardMockup() {
  const sites = [
    { domain: "yourshop.com", plan: "Growth", status: "Live" },
    { domain: "portfolio.ninja", plan: "Starter", status: "Live" },
    { domain: "studio.lol", plan: "Pro", status: "Live" },
  ];
  return (
    <div className="page-enter mx-auto mt-14 w-full max-w-4xl overflow-hidden border-2 border-ink bg-canvas text-left shadow-pixel-lg" style={{ animationDelay: "0.15s" }}>
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b-2 border-ink bg-surface-night px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 border border-ink bg-rainbow-red" />
          <span className="h-3 w-3 border border-ink bg-accent-banana" />
          <span className="h-3 w-3 border border-ink bg-rainbow-green" />
        </span>
        <span className="inline-flex items-center gap-1.5 border border-hairline-strong bg-surface-dark-elevated px-3 py-1 font-mono text-xs text-on-dark-soft">
          <Lock size={11} /> app.kerahosting.com/dashboard
        </span>
      </div>

      <div className="grid md:grid-cols-[1fr_1.2fr]">
        {/* Sites */}
        <div className="border-b border-hairline p-5 md:border-r md:border-b-0">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.88px] text-muted uppercase">
            <Server size={13} /> Your websites
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {sites.map((s) => (
              <li key={s.domain} className="flex items-center justify-between border border-hairline px-3.5 py-3">
                <div>
                  <p className="font-mono text-[13px] text-ink">{s.domain}</p>
                  <p className="text-xs text-muted">{s.plan} plan</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                  <span className="h-1.5 w-1.5 rounded-none bg-success" /> {s.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stats + deploy */}
        <div className="p-5">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.88px] text-muted uppercase">
            <Activity size={13} /> This month
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: "Uptime", value: "99.98%" },
              { label: "Visitors", value: "48.2k" },
              { label: "Load time", value: "0.4s" },
            ].map((s) => (
              <div key={s.label} className="bg-canvas-soft px-3 py-3">
                <p className="font-sans text-lg font-semibold tracking-tight text-ink">{s.value}</p>
                <p className="text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 border-2 border-ink bg-surface-dark p-4 font-mono text-[13px] leading-6 text-on-dark-soft shadow-pixel-sm">
            <p className="flex items-center gap-2 text-white"><Terminal size={13} /> Deploy</p>
            <p><span className="text-accent-bright">$</span> kera deploy --production</p>
            <p><span className="text-success">✓</span> Live at yourshop.com <span className="text-muted">(312ms)</span><span className="cursor-blink"> _</span></p>
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink">
            <Rocket size={15} className="text-text-link" /> Last deploy: 2 minutes ago — no downtime
          </p>
        </div>
      </div>
    </div>
  );
}

/* Golden pixel embers rising through the hero (Wukong-style sparks). */
function HeroSparks() {
  const sparks = useMemo(() => {
    const colors = ["#ffd426", "#47c2ff", "#ffffff", "#ffd426", "#ff8c1a"];
    return Array.from({ length: 24 }, (_, i) => ({
      left: (i * 41 + 7) % 97,
      bottom: (i * 13) % 36,
      size: [4, 4, 6, 6, 8][i % 5],
      color: colors[i % colors.length],
      duration: 3.2 + ((i * 7) % 10) / 3,
      delay: ((i * 11) % 40) / 10,
    }));
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparks.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{
            left: `${s.left}%`,
            bottom: `${s.bottom}%`,
            width: s.size,
            height: s.size,
            background: s.color,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* 8-bit pixel bulb used as the dot over the i in "ideas". X=banana, W=highlight, G=screw base. */
const bulbPattern = [
  "..XXX..",
  ".XXXXX.",
  "XXWXXXX",
  "XXXXXXX",
  "XXXXXXX",
  ".XXXXX.",
  "..XXX..",
  "...X...",
  "..GGG..",
  "..GGG..",
  "...G...",
];
const bulbColors = { X: "#ffd426", W: "#ffffff", G: "#8b95a7" };

function PixelBulb() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 7 11"
      shapeRendering="crispEdges"
      className="animate-floaty absolute"
      style={{
        width: "0.38em",
        height: "auto",
        top: "-0.28em",
        left: "50%",
        marginLeft: "-0.19em",
      }}
    >
      {bulbPattern.map((row, y) =>
        row.split("").map((ch, x) =>
          bulbColors[ch] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={bulbColors[ch]} />
          ) : null
        )
      )}
    </svg>
  );
}

/* ---------------------------------- Page ---------------------------------- */

const features = [
  {
    icon: Zap, title: "Fast by default",
    text: "NVMe storage, HTTP/3, and an included CDN on Growth and Pro. Your pages load in milliseconds, not seconds.",
  },
  {
    icon: ShieldCheck, title: "Free SSL & security",
    text: "Every plan includes an auto-renewing SSL certificate, malware scanning, and DDoS protection out of the box.",
  },
  {
    icon: DatabaseBackup, title: "Backups you can trust",
    text: "Automatic backups on every plan — daily on Growth and Pro — with one-click restore when you need it.",
  },
  {
    icon: Globe2, title: "Domains in minutes",
    text: "Register .com, .ninja, and .lol domains with transparent NPR pricing. No hidden renewal jumps, ever.",
  },
  {
    icon: Mail, title: "Professional email",
    text: "Email at your own domain — hello@yourbusiness.com — with spam filtering and webmail included.",
  },
  {
    icon: LifeBuoy, title: "Support in your language",
    text: "Real humans in Kathmandu, in English and Nepali. We'll help with migration, DNS, and setup — not just billing.",
  },
];

const steps = [
  { n: "01", title: "Pick a plan", text: "Start at Rs. 99/month. Every plan includes SSL, backups, and unlimited bandwidth for fair use." },
  { n: "02", title: "Connect your domain", text: "Register a new domain, or bring your own. Already hosted elsewhere? We'll migrate your site for free." },
  { n: "03", title: "Go live", text: "Install WordPress in one click, deploy with Git, or upload your files. Most sites are live within the hour." },
];

function Home() {
  const [billing, setBilling] = useState("yearly");
  const [domainQuery, setDomainQuery] = useState("");
  const navigate = useNavigate();

  const searchDomain = (e) => {
    e.preventDefault();
    navigate(domainQuery.trim() ? `/domains?q=${encodeURIComponent(domainQuery.trim())}` : "/domains");
  };

  return (
    <>
      {/* Hero */}
      <section className="hero-sky overflow-hidden">
        <HeroSparks />
        <div className={`${container} flex flex-col items-center pt-20 pb-16 text-center lg:pt-24`}>
          <Badge><span className="h-1.5 w-1.5 rounded-none bg-success" /> Hosting company based in Nepal</Badge>
          <h1 className="display-mega mt-6 max-w-3xl text-ink">
            <span className="text-accent-banana">Your</span>{" "}
            <span className="relative inline-block">
              <span aria-hidden="true">ı</span>
              <span className="sr-only">i</span>
              <PixelBulb />
            </span>deas deserve
            <span className="block">better hosting.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-6 text-body lg:text-lg">
            Launch your website with reliable, fast, and affordable hosting in
            NPR. Everything you need to take your ideas online, in one place.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryLink to="/register">Get started <ArrowRight size={16} /></PrimaryLink>
            <SecondaryLink to="/pricing">Explore plans</SecondaryLink>
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-muted">
            {["Free SSL included", "No setup fee", "Free migration included"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5"><Check size={14} className="text-success" />{t}</span>
            ))}
          </p>
          <DashboardMockup />
        </div>
        <RainbowRule />
      </section>

      {/* Stats */}
      <section className="border-b-2 border-ink">
        <div className={`${container} grid grid-cols-2 gap-8 py-12 lg:grid-cols-4`}>
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-ink">{s.value}</p>
              <p className="mt-1 text-sm text-body">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Why Kera"
            title="Everything you need, nothing you don't"
            lead="One simple platform for your website, domain, and email — with honest NPR pricing and support that speaks your language."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="border-2 border-hairline-strong bg-canvas p-6 shadow-card-hover transition-transform duration-200 hover:-translate-y-1 hover:shadow-pixel">
                <span className="flex h-10 w-10 items-center justify-center bg-accent-banana border-2 border-ink text-ink">
                  <f.icon size={19} />
                </span>
                <h3 className="mt-4 font-sans text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer / dark section */}
      <section className="border-y-2 border-ink bg-canvas-soft py-24">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
          <div>
            <Badge>For developers</Badge>
            <h2 className="display-lg mt-4 text-ink">Deploy in minutes, not weekends</h2>
            <p className="mt-4 max-w-lg text-base leading-6 text-body">
              Git deploys, staging sites, and a proper terminal when you want it —
              with the simplicity first-timers need. Growth and Pro include staging,
              and Pro adds Git-based deploys.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {["Staging site for every project (Growth & Pro)", "PHP, Node.js, MySQL & PostgreSQL ready", "SSH access and cron on Pro"].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] text-body">
                  <Check size={17} className="mt-0.5 shrink-0 text-ink" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <SecondaryLink to="/hosting">See hosting features <ArrowRight size={16} /></SecondaryLink>
            </div>
          </div>
          <div className="border-2 border-ink bg-surface-dark p-6 font-mono text-[13px] leading-7 text-on-dark-soft shadow-pixel-banana">
            <p className="flex items-center gap-2 border-b border-surface-dark-elevated pb-3 text-white">
              <Terminal size={14} /> terminal — kera
            </p>
            <p className="pt-3"><span className="text-accent-bright">$</span> kera deploy --production</p>
            <p><span className="text-success">✓</span> Building your site…</p>
            <p><span className="text-success">✓</span> SSL installed · CDN enabled</p>
            <p><span className="text-success">✓</span> Backups scheduled (daily)</p>
            <p className="text-white">→ Live at yourbusiness.com in 48s</p>
            <p className="pt-3 text-[#6b7280]"># …and support replies in Nepali when you need them</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Getting started"
            title="Live in three steps"
            lead="No setup fees, no surprise renewals. Most websites are online within the hour."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="border-2 border-hairline-strong bg-canvas p-6">
                <span className="flex h-8 w-8 items-center justify-center bg-accent-banana border-2 border-ink font-mono text-[13px] font-medium text-ink">
                  {s.n}
                </span>
                <h3 className="mt-4 font-sans text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="border-t-2 border-ink bg-canvas-soft py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple pricing in rupees"
            lead="Start free-domain eligible plans from Rs. 99/month. Pay with eSewa, Khalti, FonePay, or card. Cancel anytime."
          />
          <div className="mt-8 text-center">
            <BillingToggle billing={billing} setBilling={setBilling} />
          </div>
          <div className="mt-10">
            <PricingGrid billing={billing} />
          </div>
          <p className="mt-8 text-center text-sm text-body">
            Not sure which plan fits?{" "}
            <Link to="/pricing" className="font-medium text-text-link hover:underline">Compare all features</Link>
          </p>
        </div>
      </section>

      {/* Domains teaser */}
      <section className="py-24">
        <div className={`${container} flex flex-col items-center text-center`}>
          <SectionHeading
            eyebrow="Domains"
            title="Find your perfect domain"
            lead="Transparent NPR pricing, free WHOIS privacy, and DNS setup handled for you."
          />
          <form onSubmit={searchDomain} className="mt-10 flex w-full max-w-xl gap-2">
            <div className="relative flex-1">
              <Search size={17} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
              <input
                value={domainQuery}
                onChange={(e) => setDomainQuery(e.target.value)}
                placeholder="yourbusiness"
                aria-label="Domain name to search"
                className="h-11 w-full border-2 border-hairline-strong bg-canvas pr-4 pl-11 font-mono text-base text-ink placeholder:text-muted focus:border-ink focus:shadow-pixel-banana focus:outline-none"
              />
            </div>
            <button type="submit" className="inline-flex h-11 shrink-0 items-center border-2 border-primary bg-primary px-5 font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
              Search
            </button>
          </form>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {tlds.slice(0, 6).map((t) => (
              <span key={t.ext} className="rounded-none border-2 border-hairline-strong bg-canvas px-3.5 py-1.5 font-mono text-[13px] text-body">
                {t.ext} <span className="text-ink">{formatNPR(t.price)}/yr</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t-2 border-ink bg-canvas-soft py-24">
        <div className={container}>
          <SectionHeading eyebrow="Loved locally" title="From Kathmandu to Pokhara" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex flex-col border-2 border-hairline-strong bg-canvas p-6">
                <blockquote className="flex-1 text-[15px] leading-6 text-body">“{t.quote}”</blockquote>
                <figcaption className="mt-5 border-t border-hairline pt-4">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-muted">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={faqs.slice(0, 4)} />
            <p className="mt-6 text-center text-sm text-body">
              Still curious? <Link to="/contact" className="font-medium text-text-link hover:underline">Talk to our team</Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to put your idea online?"
        lead="Join Kera Hosting today — free SSL, daily backups, and honest NPR pricing from day one."
        secondary={{ to: "/pricing", label: "Explore plans" }}
      />
    </>
  );
}

export default Home;
