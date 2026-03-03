import { MapPin } from "lucide-react";

const cities = [
  { name: "New York", state: "NY", x: "78%", y: "28%" },
  { name: "New Jersey", state: "NJ", x: "76%", y: "30%" },
  { name: "Chicago", state: "IL", x: "62%", y: "26%" },
  { name: "Dallas", state: "TX", x: "55%", y: "55%" },
];

export default function USADebutSection() {
  const scrollToStayUpdated = () => {
    const el = document.getElementById("stay-updated");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="usa-debut"
      className="relative py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.03 265) 0%, oklch(0.07 0.04 260) 50%, oklch(0.09 0.03 265) 100%)",
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url(/assets/generated/usa-debut-bg.dim_1920x600.png)",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.65 0.22 35 / 0.15) 0%, transparent 70%)",
        }}
      />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-roboto-condensed text-xs font-bold tracking-[0.4em] text-saffron uppercase border border-saffron/40 px-4 py-2">
            🇺🇸 INTERNATIONAL DEBUT
          </span>
          <h2 className="font-anton text-5xl sm:text-6xl md:text-7xl text-white mt-6 mb-4 leading-tight">
            BRINGING THE DIVINE EPIC
            <br />
            <span className="text-saffron neon-glow-gold">
              TO AMERICAN SHORES
            </span>
          </h2>
          <div className="w-24 h-1 gradient-saffron-gold mx-auto mb-6" />
          <p className="font-inter text-white/60 text-lg max-w-2xl mx-auto">
            After 200+ performances across India, Humare Ram is crossing oceans
            to bring the grandeur of the Ramayana to the United States for the
            very first time.
          </p>
        </div>

        {/* Map + Cities Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* SVG Map */}
          <div className="relative">
            <div
              className="relative w-full aspect-[16/9] border border-saffron/20 overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.11 0.04 265), oklch(0.14 0.05 270))",
              }}
            >
              {/* Simple US Map SVG */}
              <svg
                viewBox="0 0 960 600"
                className="w-full h-full"
                role="img"
                aria-label="Map of United States showing upcoming tour cities"
                style={{
                  filter: "drop-shadow(0 0 20px oklch(0.65 0.22 35 / 0.3))",
                }}
              >
                {/* US outline - simplified */}
                <path
                  d="M 150 120 L 200 100 L 280 90 L 380 85 L 480 80 L 580 85 L 680 90 L 760 100 L 820 120 L 850 150 L 860 200 L 850 260 L 820 310 L 800 350 L 780 380 L 760 400 L 720 420 L 680 430 L 640 440 L 600 450 L 560 460 L 520 465 L 480 460 L 440 450 L 400 440 L 360 430 L 320 420 L 280 410 L 240 400 L 200 380 L 170 350 L 150 310 L 140 260 L 140 200 Z"
                  fill="oklch(0.15 0.05 265)"
                  stroke="oklch(0.65 0.22 35 / 0.4)"
                  strokeWidth="2"
                />
                {/* Alaska hint */}
                <path
                  d="M 150 380 L 180 370 L 200 380 L 210 400 L 190 420 L 160 415 Z"
                  fill="oklch(0.15 0.05 265)"
                  stroke="oklch(0.65 0.22 35 / 0.3)"
                  strokeWidth="1.5"
                />
                {/* Hawaii hint */}
                <ellipse
                  cx="230"
                  cy="460"
                  rx="20"
                  ry="10"
                  fill="oklch(0.15 0.05 265)"
                  stroke="oklch(0.65 0.22 35 / 0.3)"
                  strokeWidth="1.5"
                />

                {/* City markers */}
                {/* New York ~78%, 28% of 960x600 = 749, 168 */}
                <g>
                  <circle
                    cx="749"
                    cy="168"
                    r="8"
                    fill="oklch(0.65 0.22 35)"
                    opacity="0.9"
                  >
                    <animate
                      attributeName="r"
                      values="8;14;8"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0.4;0.9"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="749" cy="168" r="4" fill="oklch(0.85 0.18 85)" />
                  <text
                    x="762"
                    y="163"
                    fill="oklch(0.85 0.18 85)"
                    fontSize="11"
                    fontFamily="Anton, sans-serif"
                    letterSpacing="1"
                  >
                    NEW YORK
                  </text>
                </g>

                {/* New Jersey ~76%, 30% = 730, 180 */}
                <g>
                  <circle
                    cx="730"
                    cy="185"
                    r="8"
                    fill="oklch(0.85 0.22 195)"
                    opacity="0.9"
                  >
                    <animate
                      attributeName="r"
                      values="8;14;8"
                      dur="2.3s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0.4;0.9"
                      dur="2.3s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="730" cy="185" r="4" fill="oklch(0.85 0.22 195)" />
                  <text
                    x="743"
                    y="180"
                    fill="oklch(0.85 0.22 195)"
                    fontSize="11"
                    fontFamily="Anton, sans-serif"
                    letterSpacing="1"
                  >
                    NEW JERSEY
                  </text>
                </g>

                {/* Chicago ~62%, 26% = 595, 156 */}
                <g>
                  <circle
                    cx="595"
                    cy="156"
                    r="8"
                    fill="oklch(0.65 0.28 330)"
                    opacity="0.9"
                  >
                    <animate
                      attributeName="r"
                      values="8;14;8"
                      dur="1.8s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0.4;0.9"
                      dur="1.8s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="595" cy="156" r="4" fill="oklch(0.65 0.28 330)" />
                  <text
                    x="608"
                    y="151"
                    fill="oklch(0.65 0.28 330)"
                    fontSize="11"
                    fontFamily="Anton, sans-serif"
                    letterSpacing="1"
                  >
                    CHICAGO
                  </text>
                </g>

                {/* Dallas ~55%, 55% = 528, 330 */}
                <g>
                  <circle
                    cx="528"
                    cy="330"
                    r="8"
                    fill="oklch(0.65 0.22 35)"
                    opacity="0.9"
                  >
                    <animate
                      attributeName="r"
                      values="8;14;8"
                      dur="2.5s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0.4;0.9"
                      dur="2.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="528" cy="330" r="4" fill="oklch(0.85 0.18 85)" />
                  <text
                    x="541"
                    y="325"
                    fill="oklch(0.85 0.18 85)"
                    fontSize="11"
                    fontFamily="Anton, sans-serif"
                    letterSpacing="1"
                  >
                    DALLAS
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* City Cards */}
          <div className="space-y-4">
            <h3 className="font-anton text-2xl text-white/60 tracking-widest mb-6 uppercase">
              Upcoming Cities
            </h3>
            {cities.map((city, i) => (
              <div
                key={city.name}
                className="flex items-center gap-4 border border-saffron/20 bg-midnight-blue-mid p-4 hover:border-saffron/50 transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center font-anton text-midnight-blue flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.22 35), oklch(0.85 0.18 85))",
                  }}
                >
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="font-anton text-xl text-white group-hover:text-gold transition-colors">
                    {city.name}
                  </div>
                  <div className="font-roboto-condensed text-xs font-bold tracking-widest text-white/40 uppercase">
                    {city.state} · United States
                  </div>
                </div>
                <span className="font-roboto-condensed text-xs font-bold tracking-widest px-3 py-1 border border-saffron/50 text-saffron uppercase">
                  Coming Soon
                </span>
                <MapPin className="w-4 h-4 text-saffron/50 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="font-roboto-condensed text-white/50 text-sm font-bold tracking-widest uppercase mb-6">
            Mark Interested · Get Early Access
          </p>
          <button
            type="button"
            onClick={scrollToStayUpdated}
            className="font-anton text-xl tracking-widest text-midnight-blue px-12 py-5 transition-all duration-300 hover:scale-105"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.65 0.22 35), oklch(0.85 0.18 85))",
              boxShadow: "0 0 30px oklch(0.65 0.22 35 / 0.5)",
            }}
          >
            MARK INTERESTED
          </button>
          <p className="font-inter text-white/30 text-sm mt-4">
            Be notified when tickets drop for your city
          </p>
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
