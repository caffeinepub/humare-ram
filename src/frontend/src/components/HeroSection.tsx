import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    id: 1,
    headline: "HUMARE RAM",
    subheadline: "Experience the Epic like never before.",
    accent: "gold",
    badge: null,
  },
  {
    id: 2,
    headline: "FEATURING",
    subheadline: "ASHUTOSH RANA & RAHULL R. BHUCHAR",
    accent: "cyan",
    badge: "STARRING",
  },
  {
    id: 3,
    headline: "SHOWING IN THE US",
    subheadline: "FOR THE FIRST TIME!",
    accent: "pink",
    badge: "🇺🇸 US DEBUT",
    highlight: true,
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(index);
        setIsTransitioning(false);
      }, 300);
    },
    [isTransitioning],
  );

  const nextSlide = useCallback(
    () => goToSlide((currentSlide + 1) % slides.length),
    [goToSlide, currentSlide],
  );
  const prevSlide = useCallback(
    () => goToSlide((currentSlide - 1 + slides.length) % slides.length),
    [goToSlide, currentSlide],
  );

  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-midnight-blue">
      {/* YouTube Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "max(100vw, calc(100vh * 16/9))",
            height: "max(100vh, calc(100vw * 9/16))",
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/LYgE0sT11Xc?autoplay=1&mute=1&controls=0&loop=1&playlist=LYgE0sT11Xc&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&enablejsapi=1&playsinline=1"
            title="Humare Ram Background"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            className="w-full h-full"
            style={{ pointerEvents: "none" }}
          />
        </div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-midnight-blue/70" />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-blue via-midnight-blue/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-blue/60 via-transparent to-midnight-blue/80" />
      </div>

      {/* Hero Banner Image Fallback */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url(/assets/generated/hero-banner.dim_1920x1080.png)",
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-saffron to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Slide Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <div
          className={`transition-all duration-300 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
        >
          {slide.badge && (
            <div className="mb-4 inline-block">
              <span
                className={`font-roboto-condensed text-sm font-bold tracking-[0.3em] px-4 py-2 border-2 uppercase ${
                  slide.accent === "pink"
                    ? "border-neon-pink text-neon-pink neon-border-pink"
                    : slide.accent === "cyan"
                      ? "border-neon-cyan text-neon-cyan neon-border-cyan"
                      : "border-gold text-gold neon-border-gold"
                }`}
              >
                {slide.badge}
              </span>
            </div>
          )}

          <h1
            className={`font-anton text-shadow-lg leading-none mb-4 ${
              slide.highlight
                ? "text-5xl sm:text-7xl md:text-8xl lg:text-9xl neon-glow-pink text-neon-pink"
                : slide.accent === "cyan"
                  ? "text-5xl sm:text-7xl md:text-8xl text-neon-cyan neon-glow-cyan"
                  : "text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] text-gold neon-glow-gold"
            }`}
          >
            {slide.headline}
          </h1>

          <p
            className={`font-roboto-condensed font-bold tracking-widest text-shadow-lg ${
              slide.highlight
                ? "text-2xl sm:text-4xl md:text-5xl text-white neon-glow-pink"
                : slide.accent === "cyan"
                  ? "text-xl sm:text-3xl md:text-4xl text-neon-cyan"
                  : "text-xl sm:text-2xl md:text-3xl text-white/90"
            }`}
          >
            {slide.subheadline}
          </p>

          {slide.highlight && (
            <div className="mt-6 flex justify-center gap-3">
              {["NEW YORK", "NEW JERSEY", "CHICAGO", "DALLAS"].map((city) => (
                <span
                  key={city}
                  className="hidden sm:inline-block font-roboto-condensed text-xs font-bold tracking-widest px-3 py-1 border border-neon-pink/50 text-neon-pink/80"
                >
                  {city}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-roboto-condensed text-xs tracking-widest text-white/50 uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>

      {/* Slide Navigation */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 border border-white/20 text-white/70 hover:text-gold hover:border-gold transition-all duration-200"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 border border-white/20 text-white/70 hover:text-gold hover:border-gold transition-all duration-200"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((slide, i) => (
          <button
            type="button"
            key={slide.id}
            onClick={() => goToSlide(i)}
            className={`transition-all duration-300 ${
              i === currentSlide
                ? "w-8 h-2 bg-gold neon-border-gold"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Nav Bar */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-4">
        <div className="font-anton text-xl text-gold tracking-widest">
          HUMARE RAM
        </div>
        <div className="hidden md:flex items-center gap-6 font-roboto-condensed text-sm font-bold tracking-widest text-white/70">
          <a href="#about" className="hover:text-gold transition-colors">
            ABOUT
          </a>
          <a href="#cast" className="hover:text-gold transition-colors">
            CAST
          </a>
          <a href="#gallery" className="hover:text-gold transition-colors">
            GALLERY
          </a>
          <a href="#usa-debut" className="hover:text-gold transition-colors">
            USA TOUR
          </a>
          <a
            href="#stay-updated"
            className="px-4 py-2 bg-saffron text-midnight-blue font-bold hover:bg-gold transition-colors"
          >
            STAY UPDATED
          </a>
        </div>
      </nav>
    </section>
  );
}
