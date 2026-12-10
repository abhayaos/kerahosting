import { useState } from "react";
import { Link } from "react-router-dom";
import { Info, Check } from "lucide-react";
import { AuthShell, inputCls, labelCls } from "../component/ui.jsx";
import { plans } from "../data/site.js";

export default function Register() {
  const [demo, setDemo] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setDemo(true);
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start hosting in minutes. Free SSL included on every plan — no setup fee."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-text-link hover:underline">Log in</Link></>}
    >
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className={labelCls}>Full name</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Anisha Shrestha" className={inputCls} />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="password" className={labelCls}>Password</label>
          <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="8+ characters" className={inputCls} />
        </div>
        <div>
          <label htmlFor="plan" className={labelCls}>Plan <span className="font-normal text-muted">(optional — change later)</span></label>
          <select id="plan" name="plan" defaultValue="growth" className={inputCls}>
            {plans.map((p) => (
              <option key={p.id} value={p.id}>{p.name} — Rs. {p.yearlyMonthly}/mo billed yearly</option>
            ))}
          </select>
        </div>

        <label className="flex cursor-pointer items-start gap-2 text-sm leading-5 text-body">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 border-hairline-strong accent-black" />
          I agree to fair-use hosting — no spam, phishing, or illegal content.
        </label>

        {demo ? (
          <p className="flex items-start gap-2 border-2 border-ink bg-surface-strong px-4 py-3 text-sm leading-5 text-ink">
            <Info size={16} className="mt-0.5 shrink-0" />
            Accounts are launching soon. This form is a demo — contact us via the Contact page and we'll set you up manually today.
          </p>
        ) : null}

        <button type="submit" className="mt-1 inline-flex h-11 items-center justify-center gap-2 border-2 border-primary bg-primary px-[18px] font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
          Create account <Check size={16} />
        </button>
        <p className="text-center text-[13px] text-muted">
          First website is free for new users under our launch offer.
        </p>
      </form>
    </AuthShell>
  );
}
