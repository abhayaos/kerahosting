import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import { plans, formatNPR } from "../data/site.js";

export const container = "mx-auto w-full max-w-[1200px] px-5 lg:px-8";

export function Badge({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.88px] uppercase ${
        dark ? "bg-surface-dark-elevated text-on-dark-soft" : "bg-surface-strong text-ink"
      }`}
    >
      {children}
    </span>
  );
}

const btnBase =
  "inline-flex h-10 items-center justify-center gap-2 rounded-btn px-[18px] text-sm font-medium transition-colors";

export function PrimaryLink({ to, children, className = "" }) {
  return (
    <Link
      to={to}
      className={`${btnBase} bg-primary text-white hover:bg-primary-active ${className}`}
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({ to, children, className = "" }) {
  return (
    <Link
      to={to}
      className={`${btnBase} border border-hairline-strong bg-canvas text-ink hover:bg-canvas-soft ${className}`}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, lead, align = "center" }) {
  const alignCls = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignCls}`}>
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="display-lg text-ink">{title}</h2>
      {lead ? <p className="text-base leading-6 text-body">{lead}</p> : null}
    </div>
  );
}

export function BillingToggle({ billing, setBilling }) {
  const opts = [
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly — save ~20%" },
  ];
  return (
    <div className="inline-flex rounded-btn border border-hairline-strong bg-canvas p-1" role="tablist" aria-label="Billing period">
      {opts.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={billing === o.id}
          onClick={() => setBilling(o.id)}
          className={`rounded-btn px-4 py-2 text-sm font-medium transition-colors ${
            billing === o.id ? "bg-primary text-white" : "text-body hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function PricingCard({ plan, billing }) {
  const price = billing === "yearly" ? plan.yearlyMonthly : plan.monthly;
  const dark = plan.featured;
  return (
    <div
      className={`flex flex-col rounded-card p-8 ${
        dark
          ? "bg-surface-dark text-white shadow-card-hover"
          : "border border-hairline-strong bg-canvas text-ink"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{plan.name}</h3>
        {plan.badge ? (
          <span className="rounded-full bg-surface-strong px-2.5 py-1 text-[11px] font-semibold tracking-[0.88px] text-ink uppercase">
            {plan.badge}
          </span>
        ) : null}
      </div>
      <p className={`mt-1 text-sm ${dark ? "text-[#b0b4ba]" : "text-body"}`}>{plan.tagline}</p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-tight">{formatNPR(price)}</span>
        <span className={`text-sm ${dark ? "text-[#b0b4ba]" : "text-body"}`}>/ month</span>
      </div>
      <p className={`mt-1 text-[13px] ${dark ? "text-[#b0b4ba]" : "text-muted"}`}>
        {billing === "yearly"
          ? `${formatNPR(price * 12)} billed yearly`
          : "Billed monthly · switch to yearly and save"}
      </p>

      <ul className="mt-6 flex flex-col gap-2.5">
        {plan.features.map((f) => (
          <li key={f} className={`flex items-start gap-2.5 text-sm ${dark ? "text-[#e8eaed]" : "text-body"}`}>
            <Check size={16} className={`mt-0.5 shrink-0 ${dark ? "text-accent-bright" : "text-ink"}`} />
            {f}
          </li>
        ))}
      </ul>

      <Link
        to="/register"
        className={`mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-btn px-[18px] text-sm font-medium transition-colors ${
          dark
            ? "bg-white text-ink hover:bg-surface-strong"
            : "bg-primary text-white hover:bg-primary-active"
        }`}
      >
        {plan.cta} <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function PricingGrid({ billing }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((p) => (
        <PricingCard key={p.id} plan={p} billing={billing} />
      ))}
    </div>
  );
}

export function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="text-base font-semibold text-ink">{item.q}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-body transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen ? (
              <p className="max-w-3xl pb-6 text-base leading-6 text-body">{item.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({ title, lead, primary, secondary }) {
  return (
    <section className="py-24">
      <div className={`${container} flex flex-col items-center gap-4 text-center`}>
        <h2 className="display-lg max-w-2xl text-ink">{title}</h2>
        {lead ? <p className="max-w-xl text-base leading-6 text-body">{lead}</p> : null}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <PrimaryLink to={primary?.to ?? "/register"}>
            {primary?.label ?? "Get started"} <ArrowRight size={16} />
          </PrimaryLink>
          {secondary ? <SecondaryLink to={secondary.to}>{secondary.label}</SecondaryLink> : null}
        </div>
      </div>
    </section>
  );
}

export function PageHero({ badge, title, lead }) {
  return (
    <section className="hero-sky">
      <div className={`${container} flex flex-col items-center gap-4 py-20 text-center lg:py-24`}>
        {badge ? <Badge><span className="h-1.5 w-1.5 rounded-full bg-success" />{badge}</Badge> : null}
        <h1 className="display-xl max-w-3xl text-ink">{title}</h1>
        {lead ? <p className="max-w-2xl text-base leading-6 text-body lg:text-lg">{lead}</p> : null}
      </div>
    </section>
  );
}

export function AuthShell({ title, subtitle, children, footer }) {
  return (
    <section className="hero-sky">
      <div className={`${container} flex justify-center py-20 lg:py-24`}>
        <div className="w-full max-w-md">
          <div className="rounded-panel border border-hairline-strong bg-canvas p-8">
            <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.84px] text-ink">{title}</h1>
            <p className="mt-2 text-sm leading-5 text-body">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
          {footer ? <p className="mt-5 text-center text-sm text-body">{footer}</p> : null}
        </div>
      </div>
    </section>
  );
}

export const inputCls =
  "h-11 w-full rounded-btn border border-hairline-strong bg-canvas px-4 text-base text-ink placeholder:text-muted focus:border-ink focus:ring-0 focus:outline-none";
export const labelCls = "mb-1.5 block text-sm font-medium text-ink";
