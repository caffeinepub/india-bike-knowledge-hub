import { Link } from "@tanstack/react-router";
import { Bike, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-bike-surface-3 border-t border-bike-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-bike-cyan rounded flex items-center justify-center">
                <Bike className="w-5 h-5 text-bike-bg" />
              </div>
              <span className="text-bike-cyan font-black text-xl tracking-widest uppercase">
                BikeIndia
              </span>
            </div>
            <p className="text-bike-muted text-sm leading-relaxed max-w-xs">
              India's most comprehensive two-wheeler knowledge hub. Explore 500+
              bikes, compare specs, and ride informed.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-bike-text font-bold uppercase tracking-wider text-sm mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Bike Catalog", to: "/catalog" },
                { label: "Compare Bikes", to: "/compare" },
                { label: "Latest News", to: "/news" },
                { label: "Knowledge Hub", to: "/knowledge" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-bike-muted hover:text-bike-cyan text-sm transition-colors"
                    data-ocid={`footer.${link.label.toLowerCase().replace(/ /g, "_")}.link`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-bike-text font-bold uppercase tracking-wider text-sm mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              {["Motorcycles", "Scooters", "Mopeds", "Electric"].map((cat) => (
                <li key={cat}>
                  <Link
                    to="/catalog"
                    className="text-bike-muted hover:text-bike-cyan text-sm transition-colors"
                    data-ocid={`footer.${cat.toLowerCase()}.link`}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-bike-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-bike-muted text-sm">
            © {year}. Built with{" "}
            <Heart className="inline w-3.5 h-3.5 text-bike-red fill-bike-red" />{" "}
            using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bike-cyan hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-bike-muted text-xs">
            India's #1 Two-Wheeler Resource
          </p>
        </div>
      </div>
    </footer>
  );
}
