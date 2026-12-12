import {
  ArrowRight,
  Compass,
  Sparkles,
  TrendingUp,
  Target,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-secondary via-background to-surface"
    >
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">

        {/* Hero content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-secondary px-4 py-2 text-sm font-medium text-primary">
            <Sparkles size={16} />
            Discover your potential
          </div>

          <h1 className="text-5xl leading-tight font-bold tracking-tight text-heading sm:text-6xl lg:text-7xl">
            Find your direction.
            <span className="mt-2 block text-primary">
              Build your future.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Every successful journey begins with the right direction.
            Explore your possibilities, discover opportunities and
            move confidently towards your future.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#explore"
              className="flex items-center gap-3 rounded-xl bg-primary px-6 py-4 font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-action-hover hover:text-heading"
            >
              Explore Opportunities
              <ArrowRight size={20} />
            </a>

            <a
              href="#about"
              className="rounded-xl border border-line bg-surface px-6 py-4 font-semibold transition hover:border-primary hover:text-primary"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Decorative career illustration */}
        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
        >
          <div className="absolute inset-8 rounded-full bg-accent/70" />

          <div className="absolute inset-16 rounded-full border border-line" />

          <div className="absolute inset-28 rounded-full border border-dashed border-primary/30" />

          <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-surface shadow-2xl shadow-primary/20 sm:h-56 sm:w-56">
            <Compass
              strokeWidth={1}
              className="h-28 w-28 rotate-12 text-primary sm:h-40 sm:w-40"
            />
          </div>

          <div className="absolute top-[12%] left-0 flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xl">
            <div className="rounded-xl bg-secondary p-3 text-primary">
              <Target size={24} />
            </div>

            <div>
              <p className="text-sm font-bold">Discover</p>
              <p className="text-xs text-muted">Your direction</p>
            </div>
          </div>

          <div className="absolute right-0 bottom-[12%] flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xl">
            <div className="rounded-xl bg-action p-3 text-heading">
              <TrendingUp size={24} />
            </div>

            <div>
              <p className="text-sm font-bold">Growth</p>
              <p className="text-xs text-muted">Your future</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}