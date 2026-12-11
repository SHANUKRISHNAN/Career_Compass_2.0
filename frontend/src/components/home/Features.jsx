import { Compass, Target, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Explore Your Possibilities",
    description:
      "Discover different directions and understand the opportunities available to you.",
  },
  {
    icon: Target,
    title: "Define Your Direction",
    description:
      "Understand your ambitions and identify meaningful goals for your future.",
  },
  {
    icon: TrendingUp,
    title: "Grow With Confidence",
    description:
      "Take purposeful steps towards personal and professional development.",
  },
];

export default function Features() {
  return (
    <section
      id="explore"
      className="scroll-mt-20 bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-widest text-primary uppercase">
            Your journey
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            A better direction for your future
          </h2>

          <p className="mt-4 leading-relaxed text-muted">
            Take your next step with clarity, purpose and confidence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:border-indigo-300 hover:shadow-xl"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-indigo-50 p-4 text-primary transition group-hover:bg-primary group-hover:text-white">
                <Icon size={28} strokeWidth={1.8} />
              </div>

              <h3 className="text-xl font-semibold">
                {title}
              </h3>

              <p className="mt-3 leading-relaxed text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}