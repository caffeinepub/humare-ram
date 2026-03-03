import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { useCountdown } from "../hooks/useCountdown";
import { useRegister } from "../hooks/useQueries";

// Target date: September 2026 US Tour
const TARGET_DATE = new Date("2026-09-01T00:00:00");

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-midnight-blue-mid border-2 border-neon-cyan neon-border-cyan flex items-center justify-center">
          <span className="font-anton text-2xl sm:text-3xl text-neon-cyan neon-glow-cyan">
            {String(value).padStart(2, "0")}
          </span>
        </div>
      </div>
      <span className="font-roboto-condensed text-xs font-bold tracking-widest text-white/50 mt-2 uppercase">
        {label}
      </span>
    </div>
  );
}

export default function StayUpdatedSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { mutate: register, isPending, isError, error } = useRegister();
  const countdown = useCountdown(TARGET_DATE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !whatsapp.trim()) return;

    register(
      {
        name: name.trim(),
        email: email.trim(),
        whatsappNumber: whatsapp.trim(),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setName("");
          setEmail("");
          setWhatsapp("");
        },
      },
    );
  };

  return (
    <section
      id="stay-updated"
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.09 0.03 265) 0%, oklch(0.12 0.06 280) 50%, oklch(0.09 0.03 265) 100%)",
      }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.85 0.22 195), transparent)",
          }}
        />
        <div
          className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.28 330), transparent)",
          }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, oklch(0.85 0.22 195) 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, oklch(0.85 0.22 195) 0px, transparent 1px, transparent 40px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="font-roboto-condensed text-xs font-bold tracking-[0.4em] text-neon-cyan uppercase border border-neon-cyan/50 px-4 py-2">
              US TOUR 2026
            </span>
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl md:text-6xl text-white mb-4 leading-tight">
            BE THE FIRST TO KNOW
            <br />
            <span className="text-neon-cyan neon-glow-cyan">
              WHEN TICKETS DROP
            </span>
          </h2>
          <p className="font-inter text-white/60 text-lg max-w-xl mx-auto">
            Join thousands of fans waiting for the divine epic to arrive on
            American shores.
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="mb-12">
          <p className="font-roboto-condensed text-center text-sm font-bold tracking-widest text-white/40 uppercase mb-6">
            US Tour Coming Soon
          </p>
          <div className="flex justify-center items-center gap-4 sm:gap-6">
            <CountdownUnit value={countdown.days} label="Days" />
            <span className="font-anton text-3xl text-neon-cyan/50 mb-6">
              :
            </span>
            <CountdownUnit value={countdown.hours} label="Hours" />
            <span className="font-anton text-3xl text-neon-cyan/50 mb-6">
              :
            </span>
            <CountdownUnit value={countdown.minutes} label="Mins" />
            <span className="font-anton text-3xl text-neon-cyan/50 mb-6">
              :
            </span>
            <CountdownUnit value={countdown.seconds} label="Secs" />
          </div>
        </div>

        {/* Form */}
        {submitted ? (
          <div className="text-center py-12 border-2 border-neon-cyan/30 bg-neon-cyan/5">
            <CheckCircle className="w-16 h-16 text-neon-cyan mx-auto mb-4" />
            <h3 className="font-anton text-3xl text-neon-cyan neon-glow-cyan mb-2">
              YOU'RE ON THE LIST!
            </h3>
            <p className="font-inter text-white/60">
              We'll notify you the moment tickets drop. Get ready for the divine
              epic!
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 font-roboto-condensed text-sm font-bold tracking-widest text-white/40 hover:text-white/70 underline transition-colors"
            >
              Register another person
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="YOUR NAME"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-transparent border-2 border-white/20 focus:border-neon-cyan text-white placeholder-white/30 font-roboto-condensed font-bold tracking-widest text-sm px-4 py-4 outline-none transition-all duration-200 focus:neon-border-cyan"
                  style={{ fontFamily: "Roboto Condensed, sans-serif" }}
                />
              </div>
              <div className="relative">
                <input
                  type="email"
                  placeholder="YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent border-2 border-white/20 focus:border-neon-cyan text-white placeholder-white/30 font-roboto-condensed font-bold tracking-widest text-sm px-4 py-4 outline-none transition-all duration-200"
                  style={{ fontFamily: "Roboto Condensed, sans-serif" }}
                />
              </div>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="WHATSAPP NUMBER"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  required
                  className="w-full bg-transparent border-2 border-white/20 focus:border-neon-cyan text-white placeholder-white/30 font-roboto-condensed font-bold tracking-widest text-sm px-4 py-4 outline-none transition-all duration-200"
                  style={{ fontFamily: "Roboto Condensed, sans-serif" }}
                />
              </div>
            </div>

            {isError && (
              <div className="flex items-center gap-2 text-red-400 font-roboto-condensed text-sm">
                <AlertCircle size={16} />
                <span>
                  {error?.message || "Something went wrong. Please try again."}
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-5 font-anton text-xl tracking-widest text-midnight-blue transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.85 0.22 195), oklch(0.75 0.18 195))",
                boxShadow: "0 0 20px oklch(0.85 0.22 195 / 0.4)",
              }}
            >
              {isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  REGISTERING...
                </>
              ) : (
                "BE THE FIRST TO KNOW WHEN TICKETS DROP"
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
