import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, ArrowRight, ShieldCheck, RefreshCw, Globe2, Check, X } from "lucide-react";
import {
  container, PageHero, SectionHeading, FaqAccordion, CtaBand,
} from "../component/ui.jsx";
import { tlds, formatNPR } from "../data/site.js";

/** Demo availability — deterministic per name+extension. Replace with a real registry API later. */
function isAvailable(name, ext) {
  const s = `${name}${ext}`;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 5 !== 0;
}

const domainFaqs = [
  {
    q: "How much does a domain cost after the first year?",
    a: "Exactly what's listed here — renewal pricing is the same transparent NPR price, every year. If a price ever changes, we email you at least 30 days before renewal.",
  },
  {
    q: "Can I transfer my existing domain to Kera?",
    a: "Yes. Unlock your domain at your current registrar, get the transfer code, and we'll handle the rest — DNS, email, and hosting included if you host with us too.",
  },
  {
    q: "Is WHOIS privacy really free?",
    a: "Yes, on every domain. Your personal details stay out of public WHOIS records at no extra cost.",
  },
  {
    q: "What about .np and .org.np domains?",
    a: "Those are issued free by the Nepal government, so we don't sell or charge for them. Register yours there, then point the DNS to your Kera hosting — we'll help you set it up for free.",
  },
];

function Domains() {
  const [params] = useSearchParams();
  const initial = (params.get("q") || "").replace(/[^a-z0-9-]/gi, "").toLowerCase();
  const [name, setName] = useState(initial);
  const [searched, setSearched] = useState(initial);
  const [error, setError] = useState("");

  const results = useMemo(() => {
    if (!searched) return [];
    return tlds.map((t) => ({ ...t, available: isAvailable(searched, t.ext) }));
  }, [searched]);

  const submit = (e) => {
    e.preventDefault();
    const clean = name.trim().toLowerCase();
    if (!clean) {
      setError("Type a domain name first — e.g. yourbusiness");
      setSearched("");
      return;
    }
    setError("");
    setSearched(clean);
  };

  return (
    <>
      <PageHero
        badge="Domains"
        title="Find a domain worth keeping"
        lead=".com, .ninja, and .lol — transparent NPR pricing, free WHOIS privacy, and DNS handled for you."
      />

      <section className="pb-24">
        <div className={container}>
          <form onSubmit={submit} className="mx-auto flex w-full max-w-2xl gap-2">
            <div className="relative flex-1">
              <Search size={17} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
              <input
                value={name}
                onChange={(e) => setName(e.target.value.replace(/[^a-z0-9-]/gi, ""))}
                placeholder="yourbusiness"
                aria-label="Domain name"
                className="h-12 w-full border-2 border-hairline-strong bg-canvas pr-4 pl-11 font-mono text-base text-ink placeholder:text-muted focus:border-ink focus:shadow-pixel-banana focus:outline-none"
              />
            </div>
            <button type="submit" className="inline-flex h-12 shrink-0 items-center border-2 border-primary bg-primary px-6 font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
              Search
            </button>
          </form>
          {error ? <p className="mt-3 text-center text-sm text-[#b91c1c]">{error}</p> : null}

          {searched && (
            <div className="mx-auto mt-10 max-w-2xl">
              <p className="text-center text-sm text-body">
                Results for <span className="font-mono font-medium text-ink">{searched}</span>
              </p>
              <ul className="mt-4 divide-y divide-hairline border-2 border-hairline-strong bg-canvas">
                {results.map((r) => (
                  <li key={r.ext} className="flex flex-wrap items-center gap-3 px-5 py-4">
                    <span className="min-w-0 flex-1 font-mono text-[15px] text-ink">
                      {searched}
                      <span className="text-body">{r.ext}</span>
                    </span>
                    {r.available ? (
                      <span className="inline-flex items-center gap-1.5 rounded-none bg-surface-strong px-2.5 py-1 text-xs font-medium text-success">
                        <Check size={13} /> Available
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-none bg-surface-strong px-2.5 py-1 text-xs font-medium text-muted">
                        <X size={13} /> Taken
                      </span>
                    )}
                    <span className="text-sm whitespace-nowrap text-body">{formatNPR(r.price)}/yr</span>
                    {r.available ? (
                      <Link to="/register" className="inline-flex h-9 items-center gap-1.5 border-2 border-primary bg-primary px-4 font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                        Register <ArrowRight size={14} />
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-center text-[13px] text-muted">
                Availability shown is a demo preview — live registration opens with accounts soon.
              </p>
            </div>
          )}

          {/* TLD price grid */}
          <div className="mt-20">
            <SectionHeading
              eyebrow="Prices"
              title="Honest domain pricing"
              lead="The price you see is the price you renew at. Free WHOIS privacy on every domain."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tlds.map((t) => (
                <div key={t.ext} className="border-2 border-hairline-strong bg-canvas p-6 shadow-card-hover transition-transform duration-200 hover:-translate-y-1 hover:shadow-pixel">
                  <p className="font-mono text-xl font-medium text-ink">{t.ext}</p>
                  <p className="mt-1 text-sm text-muted">{t.note}</p>
                  <p className="mt-4 font-sans text-lg font-semibold text-ink">
                    {formatNPR(t.price)}<span className="text-sm font-normal text-body"> /year</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Why + steps */}
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Free WHOIS privacy", text: "Your name, address, and phone stay out of public records — included on every domain, free forever." },
              { icon: RefreshCw, title: "Easy transfers", text: "Moving to Kera? We handle the transfer, DNS, and email migration. Most transfers finish within a day." },
              { icon: Globe2, title: "DNS done for you", text: "Connecting your domain to Kera hosting takes one click — no record editing, no support tickets." },
            ].map((f) => (
              <div key={f.title} className="border-2 border-hairline-strong bg-canvas p-6">
                <span className="flex h-10 w-10 items-center justify-center bg-accent-banana border-2 border-ink text-ink"><f.icon size={19} /></span>
                <h3 className="mt-4 font-sans text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink bg-canvas-soft py-24">
        <div className={container}>
          <SectionHeading eyebrow="FAQ" title="Domain questions" />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={domainFaqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Domain + hosting, sorted together"
        lead="Register your domain, get free SSL and email, and put your idea online today."
        primary={{ to: "/register", label: "Get started" }}
        secondary={{ to: "/hosting", label: "See hosting plans" }}
      />
    </>
  );
}

export default Domains;
