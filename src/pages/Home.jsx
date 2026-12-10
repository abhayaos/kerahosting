import React from 'react'

function Home() {
  return (
   <>
<main className="max-w-2xl px-12 mt-12">
  <div className="inline-flex items-center gap-2 rounded-full border border-[#D8C6FB] bg-[#F5F0FF] px-4 py-2">
    <span className="h-2 w-2 rounded-full bg-[#8B5CF6]"></span>
    <p className="text-sm font-medium text-[#6941A5]">
      Hosting company based in Nepal
    </p>
  </div>

  <h1 className="mt-7 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-black">
    Your ideas deserve
    <span className="block text-[#8B5CF6]">better hosting.</span>
  </h1>

  <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500">
    Launch your website with reliable, fast, and affordable hosting.
    Everything you need to take your ideas online, all in one place.
  </p>

  <div className="mt-8 flex flex-wrap gap-4">
    <button className="rounded-full bg-black px-7 py-3.5 text-white font-semibold hover:bg-gray-800 transition">
      Get Started →
    </button>

    <button className="rounded-full border border-gray-300 px-7 py-3.5 font-semibold text-black hover:bg-gray-100 transition">
      Explore Plans
    </button>
  </div>

  <p className="mt-5 text-sm text-gray-400">
    Simple pricing. Reliable hosting. Built for everyone.
  </p>
</main>
   </>
  )
}

export default Home
