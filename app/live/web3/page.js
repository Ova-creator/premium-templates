export const metadata = { title: 'Pastel Creative — Homepage Template', robots: { index: false } };

export default function Page() {
  return (
    <div className="bg-gradient-to-b from-violet-50 to-emerald-50 text-zinc-900">
      {/* HERO */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <span className="badge border-violet-200 text-violet-700 bg-violet-100">Creative Studio Template</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight">
            Playful <span className="text-violet-600">Pastel</span> Websites
          </h1>
          <p className="mt-5 max-w-2xl text-zinc-700">Soft color blocks, rounded cards and airy grids. Showcase your work with clarity.</p>
          <div className="mt-8 flex gap-3">
            <a href="#portfolio" className="inline-flex items-center rounded-xl px-4 py-2 font-medium text-white bg-violet-500 hover:bg-violet-400">See Work</a>
            <a href="#services" className="inline-flex items-center rounded-xl px-4 py-2 font-medium border border-zinc-300 text-zinc-800 hover:bg-white">Services</a>
          </div>
        </div>
      </section>

      {/* SERVICES CARDS */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">Brand Refresh</h3>
            <p className="mt-2 text-sm text-zinc-600">Palette, type and micro-graphics.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">Portfolio Layouts</h3>
            <p className="mt-2 text-sm text-zinc-600">Grids and editorial case pages.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">CMS Setup</h3>
            <p className="mt-2 text-sm text-zinc-600">Write once, reuse everywhere.</p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="aspect-[4/3] rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center">
              <span className="text-emerald-500 text-sm">Your Artwork</span>
            </div>
            <h3 className="mt-4 font-semibold">Playful Landing</h3>
            <p className="text-sm text-zinc-600">Bold type and pastel hero blocks.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="aspect-[4/3] rounded-lg bg-indigo-100 border border-indigo-200 flex items-center justify-center">
              <span className="text-indigo-500 text-sm">Your Artwork</span>
            </div>
            <h3 className="mt-4 font-semibold">Soft Portfolio</h3>
            <p className="text-sm text-zinc-600">Clean grid powered by whitespace.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL + CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <blockquote className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          “The pastel template makes our work shine without clutter.”
          <div className="mt-3 text-sm text-zinc-600">— Creative Director</div>
        </blockquote>
        <div className="mt-8 rounded-2xl border border-violet-200 bg-violet-100 p-6">
          <h3 className="text-xl font-bold text-violet-900">Let’s design something lovely</h3>
          <div className="mt-4 flex gap-3">
            <a href="/contact" className="inline-flex items-center rounded-xl px-4 py-2 font-medium text-white bg-violet-500 hover:bg-violet-400">Get a Quote</a>
            <a href="/projects" className="inline-flex items-center rounded-xl px-4 py-2 font-medium border border-violet-300 text-violet-900 hover:bg-violet-200">See Templates</a>
          </div>
        </div>
      </section>
    </div>
  );
}
