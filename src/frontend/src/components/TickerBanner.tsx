const items = [
  { id: "item-1", text: "🎭 HUMARE RAM" },
  { id: "item-2", text: "🇺🇸 US DEBUT TOUR" },
  { id: "item-3", text: "⭐ ASHUTOSH RANA" },
  { id: "item-4", text: "🎵 SONU NIGAM" },
  { id: "item-5", text: "🎶 SHANKAR MAHADEVAN" },
  { id: "item-6", text: "🎤 KAILASH KHER" },
  { id: "item-7", text: "200+ PERFORMANCES" },
  { id: "item-8", text: "20+ CITIES IN INDIA" },
  { id: "item-9", text: "🎭 HUMARE RAM" },
  { id: "item-10", text: "🇺🇸 US DEBUT TOUR" },
  { id: "item-11", text: "⭐ ASHUTOSH RANA" },
  { id: "item-12", text: "🎵 SONU NIGAM" },
  { id: "item-13", text: "🎶 SHANKAR MAHADEVAN" },
  { id: "item-14", text: "🎤 KAILASH KHER" },
  { id: "item-15", text: "200+ PERFORMANCES" },
  { id: "item-16", text: "20+ CITIES IN INDIA" },
];

export default function TickerBanner() {
  return (
    <div
      className="relative overflow-hidden py-3 border-y border-saffron/30"
      style={{
        background:
          "linear-gradient(90deg, oklch(0.65 0.22 35 / 0.15), oklch(0.85 0.18 85 / 0.15))",
      }}
    >
      <div className="flex whitespace-nowrap animate-ticker">
        {items.map((item) => (
          <span
            key={item.id}
            className="font-roboto-condensed font-bold text-sm tracking-widest text-gold/80 mx-8 uppercase"
          >
            {item.text}
            <span className="mx-8 text-saffron/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
