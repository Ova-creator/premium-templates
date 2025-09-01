export const metadata = { title: 'Tech Green — Homepage Template', robots: { index: false } };

export default function Page() {
  return (
    <div className="bg-neutral-950 text-white">
      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <span className="badge border-teal-500/40 text-teal-300 bg-teal-500/10">Tech/AI Template</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight">
            Launch <span className="text-teal-400">AI‑ready</span> Websites
          </h1>
          <p className="mt-5 max-w-2xl text-white/70">
            Dark aesthetic, high contrast and subtle code vibes. Built for performance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center rounded-xl px-4 py-2 font-medium bg-teal-500 text-neutral-950 hover:bg-teal-400">Use This Template</a>
            <a href="#features" className="btn-ghost">Features</a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-xl text-sm text-white/70">
            <div className="flex items-center gap-2 text-white/80"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Edge-ready</span></div>
            <div className="flex items-center gap-2 text-white/80"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>API hooks</span></div>
            <div className="flex items-center gap-2 text-white/80"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>JSON-LD</span></div>
            <div className="flex items-center gap-2 text-white/80"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>CWV focus</span></div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6">
            <h3 className="font-semibold text-teal-300">Server + Client</h3>
            <p className="mt-2 text-sm text-white/70">App Router structure with clean data boundaries.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6">
            <h3 className="font-semibold text-teal-300">Auth Placeholder</h3>
            <p className="mt-2 text-sm text-white/70">Slots for auth & dashboard (optional).</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6">
            <h3 className="font-semibold text-teal-300">Analytics Ready</h3>
            <p className="mt-2 text-sm text-white/70">Hooks for GA events and route insights.</p>
          </div>
        </div>
      </section>

      {/* CODE */}
      <section className="border-y border-white/10 bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6 font-mono text-sm text-teal-300 overflow-auto">
            <div>// pseudo-config</div>
            <div>{`{ seo: 'json-ld', speed: 'edge', cwv: 'A+' }`}</div>
            <div>deploy('vercel')</div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">What teams say</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <blockquote className="rounded-2xl border border-white/10 bg-neutral-900 p-6">“Snappy and clean.”<div className="mt-3 text-sm text-white/60">— Dev Lead</div></blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-neutral-900 p-6">“Easy to wire APIs.”<div className="mt-3 text-sm text-white/60">— Product Manager</div></blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-neutral-900 p-6">“SEO base included.”<div className="mt-3 text-sm text-white/60">— Growth</div></blockquote>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <details className="rounded-xl border border-white/10 p-4 bg-neutral-900">
              <summary className="font-medium">Does it include API routes?</summary>
              <p className="mt-2 text-sm text-white/70">Stubs included, wire your logic.</p>
            </details>
            <details className="rounded-xl border border-white/10 p-4 bg-neutral-900">
              <summary className="font-medium">TypeScript?</summary>
              <p className="mt-2 text-sm text-white/70">Add tsconfig when needed—styles stay the same.</p>
            </details>
          </div>
          <div className="rounded-2xl border border-teal-400/30 bg-teal-500/10 p-6">
            <h3 className="text-xl font-bold text-teal-200">Start building</h3>
            <p className="mt-1 text-white/70">Tell us your scope and timeline.</p>
            <div className="mt-6 flex gap-3">
              <a href="/contact" className="inline-flex items-center rounded-xl px-4 py-2 font-medium bg-teal-500 text-neutral-950 hover:bg-teal-400">Get a Quote</a>
              <a href="/projects" className="btn-ghost">See Templates</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
