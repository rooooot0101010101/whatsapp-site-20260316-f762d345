const featuredItems = [
  {
    "name": "Core Offering",
    "tag": "Featured",
    "description": "A concise presentation of the main value proposition."
  },
  {
    "name": "Customer Experience",
    "tag": "Trusted",
    "description": "Highlights what users can expect from the business."
  },
  {
    "name": "Next Step",
    "tag": "Action",
    "description": "Guides visitors toward contacting or purchasing."
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_transparent_45%),linear-gradient(180deg,var(--surface)_0%,#fff8f0_100%)]">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[color:var(--primary)]">Built from your WhatsApp prompt</p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">A modern website for a fitness trainer</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">This generated site turns your prompt into a clean landing page with a strong hero, featured offerings, and contact details.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#featured" className="rounded-full bg-[color:var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[color:var(--primary)]/30 transition hover:translate-y-[-1px]">Explore services</a>
              <a href="#visit" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900">Contact us</a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/40 bg-white/70 p-8 shadow-2xl shadow-black/10 backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[color:var(--accent-soft)] p-5">
                <p className="text-sm font-medium text-slate-700">Signature pick</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{featuredItems[0].name}</p>
              </div>
              <div className="rounded-2xl bg-slate-950 p-5 text-white">
                <p className="text-sm font-medium text-white/70">Fresh today</p>
                <p className="mt-2 text-2xl font-semibold">Ready to launch</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5 sm:col-span-2">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Why people come back</p>
                <ul className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                  <li>Handcrafted quality</li>
                  <li>Warm neighborhood experience</li>
                  <li>Fresh ingredients</li>
                  <li>Made to order favorites</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-6xl px-6 py-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[color:var(--primary)]">Featured</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950">Hero</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredItems.map((item) => (
            <article key={item.name} className="rounded-3xl border border-black/10 bg-white/80 p-6 shadow-sm backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--primary)]">{item.tag}</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-black/5">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[color:var(--primary)]">About</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950">Features</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">a fitness trainer is presented with a confident digital presence shaped directly from the original prompt.</p>
        </div>
        <div id="visit" className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-lg shadow-black/20">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">Visit</p>
          <h2 className="mt-3 text-3xl font-semibold">CTA</h2>
          <div className="mt-6 grid gap-4 text-sm text-white/80">
            <p>Use this section for location, hours, contact, or booking details.</p>
            <p>Hours: Mon-Sun, 8:00 AM - 8:00 PM</p>
            <p>Email: hello@a-fitness-trainer.com</p>
            <p>Phone: +1 (555) 010-2026</p>
          </div>
        </div>
      </section>
    </main>
  )
}
