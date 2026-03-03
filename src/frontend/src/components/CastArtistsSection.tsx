interface ArtistBubbleProps {
  name: string;
  role: string;
  character: string;
  imagePath: string;
  accentColor: "gold" | "cyan" | "pink" | "saffron";
}

const artists: ArtistBubbleProps[] = [
  {
    name: "Ashutosh Rana",
    role: "as Ravan",
    character: "The Iconic Powerhouse",
    imagePath: "/assets/uploads/IMG_6743-min-min-16.JPG",
    accentColor: "pink",
  },
  {
    name: "Rahull R. Bhuchar",
    role: "as Prabhu Shree Ram",
    character: "The Divine Hero",
    imagePath: "/assets/uploads/IMG_2726-min-12.JPG",
    accentColor: "gold",
  },
  {
    name: "Danish Akhtar",
    role: "as Lord Hanuman",
    character: "The Devoted Warrior",
    imagePath: "/assets/uploads/IMG_3118-min-min-7.JPG",
    accentColor: "saffron",
  },
  {
    name: "Tarun Khanna",
    role: "as Lord Shiva",
    character: "The Cosmic Destroyer",
    imagePath: "/assets/uploads/IMG_1833-min-1.JPG",
    accentColor: "cyan",
  },
  {
    name: "Harleen Kaur Rekhi",
    role: "as Mata Sita",
    character: "The Eternal Grace",
    imagePath: "/assets/uploads/IMG_7980-min-min-8.JPG",
    accentColor: "gold",
  },
  {
    name: "Karan Sharma",
    role: "as Surya Deva",
    character: "The Sun God",
    imagePath: "/assets/uploads/IMG_1142-min-min-15.JPG",
    accentColor: "saffron",
  },
];

const accentStyles: Record<
  ArtistBubbleProps["accentColor"],
  { border: string; glow: string; text: string }
> = {
  gold: {
    border: "border-gold",
    glow: "shadow-neon-gold",
    text: "text-gold",
  },
  cyan: {
    border: "border-neon-cyan",
    glow: "shadow-neon-cyan",
    text: "text-neon-cyan",
  },
  pink: {
    border: "border-neon-pink",
    glow: "shadow-neon-pink",
    text: "text-neon-pink",
  },
  saffron: {
    border: "border-saffron",
    glow: "shadow-neon-saffron",
    text: "text-saffron",
  },
};

function ArtistBubble({
  name,
  role,
  character,
  imagePath,
  accentColor,
}: ArtistBubbleProps) {
  const styles = accentStyles[accentColor];

  return (
    <div className="flex flex-col items-center group cursor-pointer">
      {/* Circular Avatar */}
      <div className="relative mb-4">
        {/* Outer rotating ring */}
        <div
          className={`absolute inset-0 rounded-full border-2 ${styles.border} opacity-30 group-hover:opacity-70 transition-opacity duration-300 scale-110`}
          style={{ animation: "rotate-slow 20s linear infinite" }}
        />
        {/* Glow ring */}
        <div
          className={`absolute inset-0 rounded-full border-2 ${styles.border} ${styles.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />
        {/* Image container */}
        <div
          className={`relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-3 ${styles.border} border-4 transition-all duration-300 group-hover:${styles.glow}`}
        >
          <img
            src={imagePath}
            alt={name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                parent.style.background =
                  "linear-gradient(135deg, oklch(0.18 0.06 265), oklch(0.25 0.08 265))";
                const initials = document.createElement("div");
                initials.className =
                  "absolute inset-0 flex items-center justify-center font-anton text-3xl text-gold";
                initials.textContent = name
                  .split(" ")
                  .map((n) => n[0])
                  .join("");
                parent.appendChild(initials);
              }
            }}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-midnight-blue/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Artist Info */}
      <div className="text-center">
        <h3
          className={`font-anton text-lg sm:text-xl ${styles.text} tracking-wide mb-1 group-hover:neon-glow-gold transition-all duration-300`}
        >
          {name}
        </h3>
        <p className="font-roboto-condensed font-bold text-white/80 text-sm tracking-widest uppercase mb-1">
          {role}
        </p>
        <p className="font-inter text-white/40 text-xs italic">{character}</p>
      </div>
    </div>
  );
}

export default function CastArtistsSection() {
  return (
    <section
      id="cast"
      className="relative py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.03 265) 0%, oklch(0.11 0.04 270) 50%, oklch(0.09 0.03 265) 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(0.85 0.18 85), transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-roboto-condensed text-xs font-bold tracking-[0.4em] text-gold uppercase border border-gold/40 px-4 py-2">
            THE PERFORMERS
          </span>
          <h2 className="font-anton text-5xl sm:text-6xl md:text-7xl text-white mt-6 mb-4">
            CAST & <span className="text-saffron neon-glow-gold">ARTISTS</span>
          </h2>
          <div className="w-24 h-1 gradient-saffron-gold mx-auto mb-4" />
          <p className="font-inter text-white/50 max-w-xl mx-auto">
            World-class performers bringing the divine characters of the
            Ramayana to life on stage.
          </p>
        </div>

        {/* Artist Grid */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 lg:gap-16">
          {artists.map((artist) => (
            <ArtistBubble key={artist.name} {...artist} />
          ))}
        </div>
      </div>
    </section>
  );
}
