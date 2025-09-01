export const metadata = { title: 'Corporate Blue — Homepage Template', robots: { index: false } };

export default function Page() {
  return (
    <div className="bg-white text-slate-900">
      {/* HERO */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <span className="badge border-blue-200 text-blue-700 bg-blue-50">Corporate Template</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight">
            Professional <span className="text-blue-600">Business</span> Websites
          </h1>
          <p className="mt-5 max-w-2xl text-slate-600">
            Clean layouts, reliable performance and crisp typography. Ship a trustworthy online presence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium text-white bg-blue-600 hover:bg-blue-700">Use This Template</a>
            <a href="#cases" className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium border border-slate-300 hover:bg-slate-50">View Case Studies</a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-xl text-sm text-slate-700">
            <div className="flex items-center gap-2 text-slate-700"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Fast to load</span></div>
            <div className="flex items-center gap-2 text-slate-700"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Accessible</span></div>
            <div className="flex items-center gap-2 text-slate-700"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>SEO ready</span></div>
            <div className="flex items-center gap-2 text-slate-700"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Easy to maintain</span></div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">What you get</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold">Clear Information Architecture</h3>
            <p className="mt-2 text-sm text-slate-600">Straightforward navigation and content hierarchy.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold">Brand-ready Components</h3>
            <p className="mt-2 text-sm text-slate-600">Buttons, cards and sections ready to be themed.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold">Lead Capture</h3>
            <p className="mt-2 text-sm text-slate-600">Simple forms and CTAs that convert.</p>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="cases" className="bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">Case studies</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="aspect-[16/9] rounded-lg bg-slate-100 border border-slate-200" />
              <h3 className="mt-4 font-semibold">B2B Corporate Site</h3>
              <p className="text-sm text-slate-600">Streamlined pages and improved conversions.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="aspect-[16/9] rounded-lg bg-slate-100 border border-slate-200" />
              <h3 className="mt-4 font-semibold">Marketing Microsite</h3>
              <p className="text-sm text-slate-600">Fast launch with reusable sections.</p>
            </div>
          </div>
        </div>
      </section>
	  <section aria-label="Trusted by" className="bg-white">
		<div className="mx-auto max-w-6xl px-4 py-10 border-y border-slate-200">
		<p className="text-center text-sm font-medium text-slate-500">Trusted by teams like</p>
		<div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-80">
        <div className="h-10 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Your Logo</div>
        <div className="h-10 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Brand</div>
        <div className="h-10 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Acme</div>
        <div className="h-10 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Nova</div>
        <div className="h-10 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Pixel</div>
        <div className="h-10 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Orbit</div>
      </div>
    </div>
  </section>
      {/* METRICS + TESTIMONIAL */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <div className="text-4xl font-extrabold text-blue-600">95+</div>
            <div className="mt-2 text-sm text-slate-600">Lighthouse Accessibility</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <div className="text-4xl font-extrabold text-blue-600">1.2s</div>
            <div className="mt-2 text-sm text-slate-600">TTFB on Vercel</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <div className="text-4xl font-extrabold text-blue-600">A+</div>
            <div className="mt-2 text-sm text-slate-600">Core Web Vitals</div>
          </div>
        </div>
        <blockquote className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          “A reliable template that doesn’t get in the way. We shipped in a week.”
          <div className="mt-3 text-sm text-slate-600">— Your Client Name</div>
        </blockquote>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">Simple pricing</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold">Starter</h3>
              <div className="mt-2 text-3xl font-extrabold">$1,200</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>3 pages</span></li>
                <li className="flex items-center gap-2"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Contact form</span></li>
                <li className="flex items-center gap-2"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Basic SEO</span></li>
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-blue-600 bg-white p-6">
              <h3 className="font-semibold">Business</h3>
              <div className="mt-2 text-3xl font-extrabold">$2,400</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>5–7 pages</span></li>
                <li className="flex items-center gap-2"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Lead capture</span></li>
                <li className="flex items-center gap-2"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>SEO & Analytics</span></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold">Custom</h3>
              <div className="mt-2 text-3xl font-extrabold">Let’s talk</div>
              <p className="mt-4 text-sm text-slate-600">Advanced pages and integrations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16" id="contact">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>
            <div className="mt-6 space-y-4">
              <details className="rounded-xl border border-slate-200 p-4 bg-white">
                <summary className="font-medium">How fast can we launch?</summary>
                <p className="mt-2 text-sm text-slate-600">Most sites ship in 1–2 weeks.</p>
              </details>
              <details className="rounded-xl border border-slate-200 p-4 bg-white">
                <summary className="font-medium">Can I change the colors?</summary>
                <p className="mt-2 text-sm text-slate-600">Yes—everything is themeable.</p>
              </details>
            </div>
          </div>
          <div className="rounded-2xl border border-blue-200/60 bg-blue-50 p-6">
            <h3 className="text-xl font-bold text-blue-900">Let’s build</h3>
            <p className="mt-1 text-blue-900/80">Tell us about your project and timeline.</p>
            <div className="mt-6 flex gap-3">
              <a href="/contact" className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium text-white bg-blue-600 hover:bg-blue-700">Get a Quote</a>
              <a href="/projects" className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium border border-blue-300 text-blue-800 hover:bg-blue-100">See Templates</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
