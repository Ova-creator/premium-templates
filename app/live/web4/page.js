export const metadata = { title: 'Luxury Monochrome — Homepage Template', robots: { index: false } };

export default function Page() {
  return (
    <div className="bg-black text-zinc-50">
      {/* HERO */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <span className="badge border-white/20 text-zinc-200 bg-white/5">Luxury Portfolio Template</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight font-serif">
            Timeless <span className="underline decoration-zinc-700">Monochrome</span>
          </h1>
          <p className="mt-5 max-w-2xl text-zinc-400">Editorial rhythm, large typography and meticulous spacing.</p>
          <div className="mt-8 flex gap-3">
            <a href="#gallery" className="inline-flex items-center rounded-xl px-4 py-2 font-medium bg-zinc-100 text-black hover:bg-white">View Gallery</a>
            <a href="#services" className="btn-ghost">Services</a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="font-semibold">Editorial Design</h3>
            <p className="mt-2 text-sm text-zinc-400">Layouts that feel like print.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="font-semibold">Photography-first</h3>
            <p className="mt-2 text-sm text-zinc-400">Edge-to-edge imagery and grids.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="font-semibold">Premium Interactions</h3>
            <p className="mt-2 text-sm text-zinc-400">Subtle motion, no gimmicks.</p>
          </div>
        </div>
      </section>
	 {/* LOGOS ROW */}
	 <section aria-label="Featured in" className="bg-black">
		<div className="mx-auto max-w-6xl px-4 py-12 border-y border-white/10">
		<p className="text-center text-sm font-medium text-zinc-400">Featured in</p>
		<div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-80">
        <div className="h-10 rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center text-zinc-500 text-xs">Monochrome</div>
        <div className="h-10 rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center text-zinc-500 text-xs">Edition</div>
        <div className="h-10 rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center text-zinc-500 text-xs">Atelier</div>
        <div className="h-10 rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center text-zinc-500 text-xs">Studio</div>
        <div className="h-10 rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center text-zinc-500 text-xs">Gallery</div>
        <div className="h-10 rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center text-zinc-500 text-xs">Muse</div>
      </div>
    </div>
   </section>
      {/* GALLERY */}
      <section id="gallery" className="border-y border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
            <div className="aspect-[16/9] rounded-lg bg-zinc-800 border border-white/10" />
            <h3 className="mt-4 font-semibold">Editorial Layout</h3>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
            <div className="aspect-[16/9] rounded-lg bg-zinc-800 border border-white/10" />
            <h3 className="mt-4 font-semibold">Gallery Grid</h3>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL + CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <blockquote className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
          “Quiet, confident and premium. Exactly the tone we wanted.”
          <div className="mt-3 text-sm text-zinc-400">— Art Director</div>
        </blockquote>
        <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-900 p-6">
          <h3 className="text-xl font-bold">Book a consultation</h3>
          <div className="mt-4 flex gap-3">
            <a href="/contact" className="inline-flex items-center rounded-xl px-4 py-2 font-medium bg-zinc-100 text-black hover:bg-white">Get a Quote</a>
            <a href="/projects" className="btn-ghost">See Templates</a>
          </div>
        </div>
      </section>
    </div>
  );
}
