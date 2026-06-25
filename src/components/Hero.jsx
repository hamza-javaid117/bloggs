import { ArrowRight, Play, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 py-28 px-6">
      {/* Soft ambient glow accents */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-3xl text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-semibold text-indigo-600">
          <Zap className="h-3.5 w-3.5 fill-indigo-600" />
          Join 50,000+ creators sharing their journey
        </div>

        {/* Headline */}
        <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
          Share your stories with the world
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
          The ultimate platform for modern thinkers, developers, and writers.
          Focus on your craft while we handle the distribution and discovery.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 hover:shadow-indigo-600/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
            Get Started — It's Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-lg px-2 py-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300">
              <Play className="h-3 w-3 fill-slate-700 text-slate-700" />
            </span>
            How it works
          </button>
        </div>
      </div>
    </section>
  );
}