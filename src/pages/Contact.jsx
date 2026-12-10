import { useState } from "react";
import { Mail, MapPin, Clock, MessageSquare, CheckCircle2, Send } from "lucide-react";
import { container, PageHero, inputCls, labelCls } from "../component/ui.jsx";
import { site } from "../data/site.js";

const info = [
  { icon: Mail, title: "Email us", lines: [site.email, site.salesEmail], note: "For support and sales — same inbox, routed to the right team." },
  { icon: MapPin, title: "Visit us", lines: [site.location], note: "We're a remote-first team based in Kathmandu. Meetups by appointment." },
  { icon: Clock, title: "Office hours", lines: [site.hours], note: site.responseTime },
  { icon: MessageSquare, title: "Languages", lines: ["English · नेपाली"], note: "Billing, setup, DNS, migration — explain it however is easiest for you." },
];

function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        badge="Contact"
        title="Talk to a human"
        lead="Questions about plans, migration, or domains? Send us a message and we'll reply within one business day."
      />

      <section className="pb-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.2fr]`}>
          <div className="flex flex-col gap-6">
            {info.map((i) => (
              <div key={i.title} className="border-2 border-hairline-strong bg-canvas p-6">
                <span className="flex h-10 w-10 items-center justify-center bg-accent-banana border-2 border-ink text-ink"><i.icon size={19} /></span>
                <h3 className="mt-4 text-base font-semibold text-ink">{i.title}</h3>
                {i.lines.map((l) => (
                  <p key={l} className="mt-1 font-mono text-sm text-ink">{l}</p>
                ))}
                <p className="mt-2 text-sm leading-5 text-body">{i.note}</p>
              </div>
            ))}
          </div>

          <div className="h-fit border-2 border-hairline-strong bg-canvas p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-accent-banana">
                  <CheckCircle2 size={26} className="text-ink" />
                </span>
                <h2 className="text-xl font-semibold text-ink">Message received</h2>
                <p className="max-w-sm text-[15px] leading-6 text-body">
                  Dhanyabad! We'll reply to your email within one business day
                  ({site.hours}).
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-3 inline-flex h-10 items-center border-2 border-hairline-strong px-[18px] text-sm font-medium text-ink hover:bg-canvas-soft"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h2 className="text-xl font-semibold text-ink">Send a message</h2>
                <p className="mt-1 text-sm text-body">We reply from {site.email}.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelCls}>Your name</label>
                    <input id="c-name" name="name" required autoComplete="name" placeholder="Anisha Shrestha" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelCls}>Email</label>
                    <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="c-topic" className={labelCls}>Topic</label>
                  <select id="c-topic" name="topic" defaultValue="hosting" className={inputCls}>
                    <option value="hosting">Web hosting plans</option>
                    <option value="domain">Domains</option>
                    <option value="migration">Migrate my site</option>
                    <option value="billing">Billing</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label htmlFor="c-message" className={labelCls}>Message</label>
                  <textarea
                    id="c-message" name="message" required rows={6}
                    placeholder="Tell us about your project — what are you building, and what do you need help with?"
                    className="w-full border-2 border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted focus:border-ink focus:shadow-pixel-banana focus:outline-none"
                  />
                </div>

                <button type="submit" className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 border-2 border-primary bg-primary px-[18px] font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:w-auto">
                  Send message <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
