import { useState } from "react";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { AuthShell, inputCls, labelCls } from "../component/ui.jsx";

export default function Login() {
  const [demo, setDemo] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setDemo(true);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage your websites, domains, and email."
      footer={<>New to Kera? <Link to="/register" className="font-medium text-text-link hover:underline">Create an account</Link></>}
    >
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="password" className={labelCls}>Password</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" placeholder="••••••••" className={inputCls} />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-body">
            <input type="checkbox" defaultChecked className="h-4 w-4 border-hairline-strong accent-black" />
            Remember me
          </label>
          <Link to="/contact" className="font-medium text-text-link hover:underline">Forgot password?</Link>
        </div>

        {demo ? (
          <p className="flex items-start gap-2 border-2 border-ink bg-surface-strong px-4 py-3 text-sm leading-5 text-ink">
            <Info size={16} className="mt-0.5 shrink-0" />
            Demo only for now — accounts aren't connected to a backend yet. Email us at the address on the Contact page to get started.
          </p>
        ) : null}

        <button type="submit" className="mt-1 inline-flex h-11 items-center justify-center border-2 border-primary bg-primary px-[18px] font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
          Log in
        </button>
      </form>
    </AuthShell>
  );
}
