import { Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(window.location.hostname || "humare-ram");

  return (
    <footer
      className="relative py-12 overflow-hidden border-t border-saffron/20"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.03 265), oklch(0.07 0.02 265))",
      }}
    >
      {/* Top accent line */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <h3 className="font-anton text-3xl text-gold neon-glow-gold mb-3">
              HUMARE RAM
            </h3>
            <p className="font-inter text-white/40 text-sm leading-relaxed">
              A monumental theatrical production bringing the divine epic of the
              Ramayana to the United States for the first time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-roboto-condensed font-bold text-xs tracking-[0.3em] text-saffron uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                "About",
                "Cast & Artists",
                "Gallery",
                "USA Tour",
                "Stay Updated",
              ].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, "-").replace("&", "").replace("--", "-")}`}
                    className="font-inter text-sm text-white/40 hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Social */}
          <div>
            <h4 className="font-roboto-condensed font-bold text-xs tracking-[0.3em] text-saffron uppercase mb-4">
              Follow the Journey
            </h4>
            <p className="font-inter text-white/40 text-sm mb-4">
              Stay connected for updates on the US tour dates, ticket drops, and
              exclusive behind-the-scenes content.
            </p>
            <a
              href="#stay-updated"
              className="inline-block font-roboto-condensed text-xs font-bold tracking-widest px-4 py-2 border border-saffron/50 text-saffron hover:bg-saffron hover:text-midnight-blue transition-all duration-200"
            >
              GET UPDATES
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-white/30 text-xs">
            © {year} Humare Ram. All rights reserved.
          </p>
          <p className="font-inter text-white/30 text-xs flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-saffron fill-saffron" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-saffron transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
