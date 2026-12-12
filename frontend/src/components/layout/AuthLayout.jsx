import { Link } from "react-router-dom";
import {
  Compass,
  ArrowLeft,
  Target,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const currentYear = new Date().getFullYear();

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-2">
      {/* Desktop branding panel */}
      <aside className="relative hidden overflow-hidden bg-indigo-950 text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">

        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
        />

        {/* Brand */}
        <Link
          to="/"
          className="relative z-10 inline-flex w-fit items-center gap-3"
        >
          <div className="rounded-xl bg-white/10 p-3">
            <Compass size={28} aria-hidden="true" />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            CareerCompass
          </span>
        </Link>

        {/* Illustration */}
        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border border-indigo-400/20" />

          <div className="absolute inset-10 rounded-full border border-indigo-400/30" />

          <div className="absolute inset-20 rounded-full border border-dashed border-indigo-400/40" />

          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl">
            <Compass
              size={120}
              strokeWidth={1}
              className="rotate-12 text-indigo-100"
            />
          </div>

          <div className="absolute top-12 left-2 rounded-2xl border border-white/10 bg-indigo-800/80 p-4 shadow-xl">
            <Target size={26} className="text-indigo-200" />
          </div>

          <div className="absolute right-0 bottom-12 rounded-2xl border border-white/10 bg-indigo-800/80 p-4 shadow-xl">
            <TrendingUp
              size={26}
              className="text-indigo-200"
            />
          </div>

          <div className="absolute top-3 right-16 rounded-xl bg-white/10 p-3">
            <Sparkles
              size={22}
              className="text-indigo-200"
            />
          </div>
        </div>

        {/* Branding content */}
        <div className="relative z-10 max-w-lg">
          <span className="text-xs font-semibold tracking-[0.25em] text-indigo-300 uppercase">
            Discover your potential
          </span>

          <h2 className="mt-5 text-4xl leading-tight font-bold tracking-tight xl:text-5xl">
            Your future begins with the right direction.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-indigo-200">
            Explore your possibilities, discover your direction
            and take confident steps towards your ambitions.
          </p>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-indigo-300">
            Discover. Develop. Achieve.
          </div>
        </div>
      </aside>

      {/* Authentication panel */}
      <main className="flex min-w-0 flex-col px-6 py-8 sm:px-12 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-slate-500 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to home
          </Link>

          {/* Mobile branding */}
          <Link
            to="/"
            className="flex items-center gap-2 lg:hidden"
          >
            <Compass
              size={25}
              aria-hidden="true"
              className="text-primary"
            />

            <span className="font-bold text-heading">
              Career<span className="text-primary">Compass</span>
            </span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full">
            {children}
          </div>
        </div>

        <footer className="text-center text-xs text-muted">
          © {currentYear} CareerCompass.
          All rights reserved.
        </footer>
      </main>
    </div>
  );
}