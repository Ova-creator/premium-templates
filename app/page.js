export default function Page(){
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold">Template Gallery</h1>
      <p className="mt-3 text-white/70 max-w-2xl">Four premium homepage templates with hero, features, portfolio/case studies, metrics/testimonials, pricing/FAQ and a strong CTA.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a href="/live/web1" className="card p-5">Corporate Blue</a>
        <a href="/live/web2" className="card p-5">Tech Green</a>
        <a href="/live/web3" className="card p-5">Pastel Creative</a>
        <a href="/live/web4" className="card p-5">Luxury Mono</a>
      </div>
    </section>
  );
}
