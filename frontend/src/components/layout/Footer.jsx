import { Compass } from "lucide-react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="inline-flex items-center gap-2">
              <Compass size={28} className="text-primary" />

              <span className="text-xl font-bold">
                Career<span className="text-primary">Compass</span>
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm text-muted">
              Discover your direction. Shape your future.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-6 text-sm text-slate-600"
          >
            <a href="#home" className="hover:text-primary">
              Home
            </a>

            <a href="#explore" className="hover:text-primary">
              Explore
            </a>

            <a href="#about" className="hover:text-primary">
              About
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-muted">
          © {currentYear} CareerCompass.
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}