import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-heading px-6 py-20 text-center text-white">

        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border border-secondary/20" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-secondary/20" />

        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-5xl">
            Your future is yours to create.
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-secondary">
            CareerCompass is a starting point for discovering
            your direction and building a meaningful future.
          </p>

          <a
            href="#explore"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-semibold text-heading transition hover:bg-accent"
          >
            Start Exploring
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}