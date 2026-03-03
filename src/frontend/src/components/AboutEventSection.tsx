import { Globe, Music, Star, Users } from "lucide-react";

const stats = [
  { value: "200+", label: "Performances", icon: Star },
  { value: "20+", label: "Cities in India", icon: Globe },
  { value: "3", label: "Musical Legends", icon: Music },
  { value: "3 HRS", label: "Immersive Drama", icon: Users },
];

const musicians = [
  { name: "Sonu Nigam", role: "Composer & Vocalist" },
  { name: "Shankar Mahadevan", role: "Composer & Vocalist" },
  { name: "Kailash Kher", role: "Composer & Vocalist" },
];

export default function AboutEventSection() {
  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden bg-midnight-blue"
    >
      {/* Top divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, oklch(0.65 0.22 35) 0%, transparent 50%), radial-gradient(circle at 80% 50%, oklch(0.85 0.18 85) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-roboto-condensed text-xs font-bold tracking-[0.4em] text-saffron uppercase border border-saffron/40 px-4 py-2">
            THE PRODUCTION
          </span>
          <h2 className="font-anton text-5xl sm:text-6xl md:text-7xl text-white mt-6 mb-4">
            ABOUT THE <span className="text-gold neon-glow-gold">EVENT</span>
          </h2>
          <div className="w-24 h-1 gradient-saffron-gold mx-auto" />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="relative border border-saffron/20 bg-midnight-blue-mid p-6 text-center group hover:border-gold/50 transition-all duration-300"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.22 35 / 0.05), oklch(0.85 0.18 85 / 0.05))",
                }}
              />
              <Icon className="w-6 h-6 text-saffron mx-auto mb-3" />
              <div className="font-anton text-4xl text-gold neon-glow-gold mb-1">
                {value}
              </div>
              <div className="font-roboto-condensed text-xs font-bold tracking-widest text-white/50 uppercase">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column */}
          <div className="space-y-10">
            {/* The Concept */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-saffron" />
                <span className="font-roboto-condensed text-xs font-bold tracking-[0.3em] text-saffron uppercase">
                  The Concept
                </span>
              </div>
              <h3 className="font-anton text-3xl text-white mb-4">
                A MONUMENTAL SPECTACLE
              </h3>
              <p className="font-inter text-white/70 leading-relaxed text-lg">
                <em className="text-gold not-italic font-semibold">
                  Humare Ram
                </em>{" "}
                is a monumental theatrical production and a grand musical
                spectacle that portrays the timeless Ramayana through an
                innovative, contemporary lens — blending ancient wisdom with
                breathtaking modern stagecraft.
              </p>
            </div>

            {/* The Experience */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-gold" />
                <span className="font-roboto-condensed text-xs font-bold tracking-[0.3em] text-gold uppercase">
                  The Experience
                </span>
              </div>
              <h3 className="font-anton text-3xl text-white mb-4">
                FROM INDIA TO THE WORLD
              </h3>
              <p className="font-inter text-white/70 leading-relaxed text-lg">
                With over{" "}
                <span className="text-gold font-semibold">
                  200 successful performances
                </span>{" "}
                across{" "}
                <span className="text-gold font-semibold">
                  20+ cities in India
                </span>
                , Humare Ram has captivated millions. Now, this extraordinary
                production is making its{" "}
                <span className="text-neon-cyan font-semibold">
                  debut international tour to the United States
                </span>{" "}
                — bringing the divine epic to American shores for the very first
                time.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-10">
            {/* Musical Grandeur */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-neon-cyan" />
                <span className="font-roboto-condensed text-xs font-bold tracking-[0.3em] text-neon-cyan uppercase">
                  Musical Grandeur
                </span>
              </div>
              <h3 className="font-anton text-3xl text-white mb-4">
                LEGENDS OF MUSIC
              </h3>
              <p className="font-inter text-white/70 leading-relaxed text-lg mb-6">
                The original soundtrack is composed and performed by three of
                India's most celebrated musical legends, creating an auditory
                experience as grand as the visual spectacle itself.
              </p>

              <div className="space-y-3">
                {musicians.map((musician, i) => (
                  <div
                    key={musician.name}
                    className="flex items-center gap-4 border border-white/10 bg-midnight-blue-mid p-4 hover:border-gold/30 transition-all duration-200"
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center font-anton text-lg text-midnight-blue flex-shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.65 0.22 35), oklch(0.85 0.18 85))",
                      }}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-roboto-condensed font-bold text-white tracking-wide">
                        {musician.name}
                      </div>
                      <div className="font-inter text-xs text-white/40">
                        {musician.role}
                      </div>
                    </div>
                    <Music className="w-4 h-4 text-gold ml-auto flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Pull Quote */}
            <blockquote className="relative border-l-4 border-saffron pl-6 py-2">
              <div className="absolute -top-2 -left-1 font-anton text-6xl text-saffron/20 leading-none">
                "
              </div>
              <p className="font-roboto-condensed text-xl font-bold text-white/80 italic leading-relaxed">
                A 3-hour immersive journey through the greatest epic ever told —
                where mythology meets modern theatre.
              </p>
            </blockquote>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
