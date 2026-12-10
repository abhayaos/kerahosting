import { useState } from "react";
import { Check } from "lucide-react";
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

        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t-2 border-ink bg-canvas-soft py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Compare"
            title="Every feature, side by side"
            lead="All plans include free SSL, unlimited bandwidth for fair use, and our 99.9% uptime SLA."
          />
          <div className="mt-12 overflow-x-auto border-2 border-hairline-strong bg-canvas">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="px-6 py-4 text-sm font-semibold text-ink">Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} className={`px-6 py-4 text-center font-pixel text-sm font-semibold ${p.featured ? "border-t-4 border-accent-banana bg-surface-dark text-white" : "text-ink"}`}>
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
        lead="Free SSL and free migration on every plan. No setup fee, ever."
        primary={{ to: "/register", label: "Get started" }}
        secondary={{ to: "/hosting", label: "See hosting features" }}
      />
    </>
  );
}

export default Pricing;
