import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import {
  container, PageHero, BillingToggle, PricingGrid, FaqAccordion, CtaBand, SectionHeading,
} from "../component/ui.jsx";
import { plans, compareRows, faqs, formatNPR } from "../data/site.js";

function Cell({ value, featured }) {
  if (value === true) return <Check size={17} className={`mx-auto ${featured ? "text-accent-bright" : "text-success"}`} aria-label="Included" />;
  if (value === false) return <span className="text-muted-soft" aria-label="Not included">—</span>;
  return <span className={`text-sm ${featured ? "text-white" : "text-body"}`}>{value}</span>;
}

function Pricing() {
  const [billing, setBilling] = useState("yearly");
  return (
    <>
      <PageHero
        badge="Pricing"
        title="Simple pricing, in rupees"
        lead="No setup fees, no renewal surprises, no USD conversion headaches. Pay with eSewa, Khalti, FonePay, or card — cancel anytime."
      />

      <section className="py-24">
        <div className={container}>
          <div className="text-center">
            <BillingToggle billing={billing} setBilling={setBilling} />
            <p className="mt-3 text-sm text-muted">
              {billing === "yearly"
                ? "Yearly prices shown per month, billed once a year."
                : "Monthly billing — switch to yearly anytime and save ~20%."}
            </p>
          </div>
          <div className="mt-10">
            <PricingGrid billing={billing} />
          </div>

          {/* Guarantee */}
          <div className="mt-6 flex flex-col items-start gap-4 rounded-panel bg-surface-dark p-8 text-white sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-btn bg-surface-dark-elevated">
              <ShieldCheck size={22} />
            </span>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">30-day money-back guarantee</h3>
              <p className="mt-1 text-[15px] leading-6 text-on-dark-soft">
                If Kera isn't right for you in the first 30 days, we'll refund your
                hosting payment in full. No questions, no exit forms.
              </p>
            </div>
            <p className="font-mono text-sm text-accent-bright">from {formatNPR(plans[0].yearlyMonthly)}/mo</p>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t border-hairline bg-canvas-soft py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Compare"
            title="Every feature, side by side"
            lead="All plans include free SSL, unlimited bandwidth for fair use, and our 99.9% uptime SLA."
          />
          <div className="mt-12 overflow-x-auto rounded-panel border border-hairline-strong bg-canvas">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="px-6 py-4 text-sm font-semibold text-ink">Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} className={`px-6 py-4 text-center text-sm font-semibold ${p.featured ? "bg-surface-dark text-white" : "text-ink"}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? "bg-canvas-soft" : ""}>
                    <td className="px-6 py-3.5 text-sm font-medium text-ink">{row.label}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className={`px-6 py-3.5 text-center ${plans[j].featured ? "bg-surface-dark" : ""}`}>
                        <Cell value={v} featured={plans[j].featured} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-hairline">
                  <td className="px-6 py-4 text-sm font-medium text-ink">Price</td>
                  {plans.map((p) => (
                    <td key={p.id} className={`px-6 py-4 text-center ${p.featured ? "bg-surface-dark" : ""}`}>
                      <span className={`text-sm font-semibold ${p.featured ? "text-white" : "text-ink"}`}>
                        {formatNPR(billing === "yearly" ? p.yearlyMonthly : p.monthly)}
                        <span className={`font-normal ${p.featured ? "text-on-dark-soft" : "text-muted"}`}>/mo</span>
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className={container}>
          <SectionHeading eyebrow="FAQ" title="Pricing questions" />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Start hosting for Rs. 99/month"
        lead="Free SSL, free migration, and a 30-day money-back guarantee on every plan."
        primary={{ to: "/register", label: "Get started" }}
        secondary={{ to: "/hosting", label: "See hosting features" }}
      />
    </>
  );
}

export default Pricing;
