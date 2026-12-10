
import React from 'react'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, ServerCrash } from 'lucide-react'

function PageNotFound() {
  return (
    <main className="min-h-[85vh] bg-white flex items-center justify-center px-5 py-16">
      <div className="max-w-xl w-full text-center">

        {/* Error Icon */}
        <div className="mx-auto mb-8 w-20 h-20 rounded-2xl bg-[#FEF3C7] flex items-center justify-center">
          <ServerCrash size={38} className="text-[#CA8A04]" />
        </div>

        {/* Error Code */}
        <h1 className="text-8xl sm:text-9xl font-extrabold tracking-tighter text-[#171717]">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#171717] mt-5">
          Page not found
        </h2>

        <p className="text-gray-500 text-base leading-7 mt-3 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist, may have been moved,
          or is temporarily unavailable.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FACC15] text-[#171717] px-6 py-3 rounded-xl font-semibold hover:bg-[#EAB308] transition-all"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-400">
            Need help? Contact{' '}
            <Link
              to="/contact"
              className="text-gray-900 font-semibold hover:underline"
            >
              Kera Support
            </Link>
          </p>
          <p className="text-xs text-gray-400 mt-3">
            © {new Date().getFullYear()} Kera Hosting. All rights reserved.
          </p>
        </div>

      </div>
    </main>
  )
}

export default PageNotFound
