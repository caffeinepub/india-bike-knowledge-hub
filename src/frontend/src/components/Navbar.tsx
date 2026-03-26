import { Link, useRouterState } from "@tanstack/react-router";
import { Bike, GitCompare, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "BIKES", to: "/catalog" },
  { label: "COMPARE", to: "/compare" },
  { label: "KNOWLEDGE", to: "/knowledge" },
  { label: "NEWS", to: "/news" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  function isActive(to: string) {
    if (to === "/") return pathname === "/";
    return pathname.startsWith(to);
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-bike-border"
      style={{
        backgroundColor: "oklch(0.13 0.012 220 / 0.96)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 bg-bike-cyan rounded flex items-center justify-center">
              <Bike className="w-5 h-5 text-bike-bg" />
            </div>
            <span className="text-bike-cyan font-black text-xl tracking-widest uppercase">
              BikeIndia
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-semibold tracking-wider uppercase transition-colors pb-1 ${
                  isActive(link.to)
                    ? "text-bike-cyan border-b-2 border-bike-cyan"
                    : "text-bike-muted hover:text-bike-text"
                }`}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/compare"
              className="flex items-center gap-1.5 bg-bike-cyan text-bike-bg px-4 py-1.5 rounded text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
              data-ocid="nav.compare_button"
            >
              <GitCompare className="w-4 h-4" />
              Compare
            </Link>
          </nav>

          <button
            type="button"
            className="md:hidden text-bike-muted hover:text-bike-text"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.menu.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden py-4 border-t border-bike-border flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-semibold tracking-wider uppercase ${
                  isActive(link.to) ? "text-bike-cyan" : "text-bike-muted"
                }`}
                onClick={() => setMenuOpen(false)}
                data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
