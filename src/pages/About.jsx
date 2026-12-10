import { HandCoins, Zap, MessagesSquare } from "lucide-react";
import { container, PageHero, SectionHeading, CtaBand } from "../component/ui.jsx";
import { stats } from "../data/site.js";

const values = [
  {
    icon: HandCoins, title: "Honest NPR pricing",
    text: "Priced in rupees, payable by eSewa, Khalti, and FonePay. The renewal price is the price you saw on day one — we'll never surprise you with a 400% renewal.",
  },
  {
    icon: Zap, title: "Fast by default, not upsold",
    text: "NVMe storage, free SSL, and backups are included in every plan — not locked behind premium tiers. Speed is the baseline, not a paid extra.",
  },
  {
    icon: MessagesSquare, title: "Support that speaks your language",
    text: "Our team is in Kathmandu and replies in English or Nepali. We'll walk you through DNS, migration, and email setup — patiently, in plain words.",
  },
];

function About() {
  return (
    <>
      <PageHero
        badge="About Kera"
        title="Hosting from Nepal, for everyone building on the web"
        lead="Kera Hosting helps students, shops, NGOs, and developers across Nepal put their ideas online — without USD pricing or outsourced support queues."
      />

      <section className="py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[1.3fr_1fr]`}>
          <div>
            <h2 className="display-lg text-ink">Why we started Kera</h2>
            <div className="mt-5 flex flex-col gap-4 text-base leading-7 text-body">
              <p>
                Too many Nepali websites were stuck on slow foreign hosts, priced in
                dollars, with support that took days to understand a simple DNS
                question. Local businesses, schools, and creators deserved better:
                fast servers, prices in rupees, and humans nearby who could actually help.
              </p>
              <p>
                Kera is our answer — a small, independent hosting company based in
                Kathmandu. We keep the platform simple on purpose: NVMe-backed
                servers, free SSL and backups on every plan, .com, .ninja, and .lol domains
                at honest NPR prices, and a dashboard anyone can understand.
              </p>
              <p>
                Whether you're launching your first portfolio, moving a shop online,
                or running a site that can't go down, we're here to keep it fast,
                secure, and online — so you can focus on the idea itself.
              </p>
            </div>
          </div>

          <div className="border-2 border-ink bg-surface-dark p-8 text-white shadow-pixel-banana">
            <div className="flex items-center gap-4">
              <img
                src="/logo-mark.jpeg"
                alt="Kera Hosting pixel banana logo"
                className="pixelated h-16 w-16 shrink-0 border-2 border-white object-cover"
                width="64"
                height="64"
              />
              <p className="font-mono text-[13px] text-accent-bright">our promise</p>
            </div>
            <p className="mt-4 text-[22px] leading-8 font-medium">
              “Simple pricing. Reliable hosting. Built for everyone.”
            </p>
            <p className="mt-4 text-[15px] leading-6 text-on-dark-soft">
              If we ever charge for something customers shouldn't have to pay for,
              we'll be the first to fix it. That's the whole business model.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-surface-dark-elevated pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-pixel text-2xl font-semibold tracking-tight">{s.value}</p>
                  <p className="mt-0.5 text-[13px] text-on-dark-soft">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink bg-canvas-soft py-24">
        <div className={container}>
          <SectionHeading eyebrow="What we believe" title="Three things we won't compromise" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-2 border-hairline-strong bg-canvas p-6">
                <span className="flex h-10 w-10 items-center justify-center bg-accent-banana border-2 border-ink text-ink"><v.icon size={19} /></span>
                <h3 className="mt-4 font-pixel text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Build something with Kera"
        lead="Join the students, shops, NGOs, and developers hosting with us from Kathmandu to Pokhara and beyond."
        primary={{ to: "/register", label: "Get started" }}
        secondary={{ to: "/contact", label: "Talk to us" }}
      />
    </>
  );
}

export default About;
