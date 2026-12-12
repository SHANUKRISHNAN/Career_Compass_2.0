import { useState } from "react";
import {
  Compass,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useAuthModal } from "../auth/AuthModalContext";


const navigation = [
  { name: "Home", href: "#home" },
  { name: "Explore", href: "#explore" },
  { name: "About", href: "#about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { openAuthModal } = useAuthModal();

  function handleAuthClick(mode) {
    setMenuOpen(false);
    openAuthModal(mode);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="rounded-xl bg-primary p-2 text-white">
            <Compass size={25} aria-hidden="true" />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Career
            <span className="text-primary">
              Compass
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-primary"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop authentication buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => handleAuthClick("login")}
            className="
              cursor-pointer rounded-xl px-4 py-3
              text-sm font-semibold text-slate-700
              transition hover:bg-indigo-50
              hover:text-primary
            "
          >
            Sign in
          </button>

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => handleAuthClick("register")}
            className="
              flex cursor-pointer items-center gap-2
              rounded-xl bg-primary px-5 py-3
              text-sm font-semibold text-white
              transition hover:bg-indigo-700
            "
          >
            Get Started
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={
            menuOpen ? "mobile-navigation" : undefined
          }
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" />
          ) : (
            <Menu aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="space-y-2 border-t border-slate-200 bg-white px-6 py-4 lg:hidden"
        >
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="
                block rounded-lg px-4 py-3
                text-sm font-medium
                hover:bg-indigo-50 hover:text-primary
              "
            >
              {item.name}
            </a>
          ))}

          <div className="space-y-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => handleAuthClick("login")}
              className="
                w-full rounded-xl border border-slate-300
                py-3 text-center font-semibold
                text-slate-700 hover:bg-slate-50
              "
            >
              Sign in
            </button>

            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => handleAuthClick("register")}
              className="
                w-full rounded-xl bg-primary py-3
                text-center font-semibold text-white
                hover:bg-indigo-700
              "
            >
              Get Started
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}