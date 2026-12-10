import { Link } from "react-router-dom";
import { Home, ArrowLeft, ServerCrash } from "lucide-react";

function PageNotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-canvas px-5 py-24">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center border-2 border-ink bg-accent-banana shadow-pixel-sm">
          <ServerCrash size={38} className="text-ink" />
        </div>

        <h1 className="font-pixel text-8xl font-semibold tracking-[-1.92px] text-ink sm:text-9xl">404</h1>
        <h2 className="mt-5 font-pixel text-2xl font-semibold text-ink sm:text-3xl">Page not found</h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-7 text-body">
          Oops! The page you're looking for doesn't exist, may have been moved,
          or is temporarily unavailable.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-11 w-full items-center justify-center gap-2 border-2 border-primary bg-primary px-[18px] font-sans text-sm font-semibold text-on-primary shadow-pixel-banana-sm transition-all hover:bg-primary-active active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:w-auto"
          >
            <Home size={17} /> Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex h-11 w-full items-center justify-center gap-2 border-2 border-hairline-strong bg-canvas px-[18px] text-sm font-medium text-ink transition-colors hover:bg-canvas-soft sm:w-auto"
          >
            <ArrowLeft size={17} /> Go Back
          </button>
        </div>

        <div className="mt-16 border-t border-hairline pt-6">
          <p className="text-sm text-body">
            Need help? Contact{" "}
            <Link to="/contact" className="font-medium text-text-link hover:underline">
              Kera Support
            </Link>
          </p>
          <p className="mt-3 text-[13px] text-muted">
            © {new Date().getFullYear()} Kera Hosting. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}

export default PageNotFound;
