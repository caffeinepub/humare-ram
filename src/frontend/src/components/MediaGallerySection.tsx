import { Play } from "lucide-react";
import { useState } from "react";
import Lightbox from "./Lightbox";

type Category = "all" | "live" | "bts" | "video";

interface GalleryItem {
  id: string;
  src: string;
  category: "live" | "bts" | "video";
  label: string;
  isVideo?: boolean;
  videoUrl?: string;
  span?: "wide" | "tall" | "normal";
}

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    src: "/assets/uploads/IMG_1833-min-1.JPG",
    category: "live",
    label: "Lord Shiva — Grand Entrance",
    span: "normal",
  },
  {
    id: "2",
    src: "/assets/uploads/IMG_0673-min-2.JPG",
    category: "live",
    label: "Ashutosh Rana as Ravan",
    span: "wide",
  },
  {
    id: "3",
    src: "/assets/uploads/IMG_0781-min-min-3.JPG",
    category: "live",
    label: "Emotional Scene on Stage",
    span: "normal",
  },
  {
    id: "4",
    src: "/assets/uploads/IMG_9897-min-4.JPG",
    category: "live",
    label: "Danish Akhtar as Hanuman",
    span: "normal",
  },
  {
    id: "5",
    src: "/assets/uploads/IMG_9400-min-5.JPG",
    category: "live",
    label: "Shiv Tandav — Purple Haze",
    span: "normal",
  },
  {
    id: "6",
    src: "/assets/uploads/IMG_0616-min-6.JPG",
    category: "live",
    label: "Shiva & Ravan Scene",
    span: "wide",
  },
  {
    id: "7",
    src: "/assets/uploads/IMG_3118-min-min-7.JPG",
    category: "live",
    label: "Hanuman — Bound & Defiant",
    span: "normal",
  },
  {
    id: "8",
    src: "/assets/uploads/IMG_7980-min-min-8.JPG",
    category: "live",
    label: "Ram & Sita — Divine Duo",
    span: "normal",
  },
  {
    id: "9",
    src: "/assets/uploads/IMG_1872-1-min-min-9.JPG",
    category: "bts",
    label: "Shiva — Behind the Scenes",
    span: "normal",
  },
  {
    id: "10",
    src: "/assets/uploads/IMG_2055-min-10.JPG",
    category: "live",
    label: "Ravan — Ravishing Fury",
    span: "normal",
  },
  {
    id: "11",
    src: "/assets/uploads/IMG_2988-min-11.JPG",
    category: "live",
    label: "Sita & Ravan — Confrontation",
    span: "wide",
  },
  {
    id: "12",
    src: "/assets/uploads/IMG_2726-min-12.JPG",
    category: "live",
    label: "Hanuman Bows to Ram",
    span: "normal",
  },
  {
    id: "13",
    src: "/assets/uploads/IMG_3098-min-min-13.JPG",
    category: "live",
    label: "Sita — Fire of Agnipariksha",
    span: "normal",
  },
  {
    id: "14",
    src: "/assets/uploads/IMG_6877-min-14.JPG",
    category: "live",
    label: "Ravan on the Throne",
    span: "normal",
  },
  {
    id: "15",
    src: "/assets/uploads/IMG_1142-min-min-15.JPG",
    category: "live",
    label: "Ram — Divine Posture",
    span: "normal",
  },
  {
    id: "16",
    src: "/assets/uploads/IMG_6743-min-min-16.JPG",
    category: "live",
    label: "Ashutosh Rana — The Legend",
    span: "wide",
  },
  {
    id: "v1",
    src: "/assets/uploads/IMG_0673-min-2.JPG",
    category: "video",
    label: "Humare Ram — Official Reel",
    isVideo: true,
    videoUrl: "https://youtube.com/shorts/DLMKfYxQUuo",
    span: "normal",
  },
  {
    id: "v2",
    src: "/assets/uploads/IMG_9897-min-4.JPG",
    category: "video",
    label: "Humare Ram — Behind the Epic",
    isVideo: true,
    videoUrl: "https://youtube.com/shorts/2R9z6yKUP4Y",
    span: "normal",
  },
  {
    id: "v3",
    src: "/assets/uploads/IMG_1833-min-1.JPG",
    category: "video",
    label: "SHIV Reel",
    isVideo: true,
    videoUrl: "https://youtube.com/shorts/71roDVR3zPw",
    span: "normal",
  },
  {
    id: "v4",
    src: "/assets/uploads/IMG_6877-min-14.JPG",
    category: "video",
    label: "Humare Ram — Full Feature",
    isVideo: true,
    videoUrl: "https://youtu.be/LYgE0sT11Xc",
    span: "wide",
  },
  {
    id: "v5",
    src: "/assets/uploads/IMG_6743-min-min-16.JPG",
    category: "video",
    label: "Ashutosh Rana Live",
    isVideo: true,
    videoUrl: "https://youtu.be/khGh8rxarto",
    span: "normal",
  },
];

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "live", label: "LIVE STILLS" },
  { id: "bts", label: "BEHIND THE SCENES" },
  { id: "video", label: "VIDEO SNIPPETS" },
];

export default function MediaGallerySection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory,
  );

  const imageOnlyItems = filtered.filter((item) => !item.isVideo);

  const openLightbox = (item: GalleryItem) => {
    if (item.isVideo && item.videoUrl) {
      window.open(item.videoUrl, "_blank");
      return;
    }
    const idx = imageOnlyItems.findIndex((i) => i.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      id="gallery"
      className="relative py-24 bg-midnight-blue overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-roboto-condensed text-xs font-bold tracking-[0.4em] text-neon-pink uppercase border border-neon-pink/40 px-4 py-2">
            THE VISUAL STORY
          </span>
          <h2 className="font-anton text-5xl sm:text-6xl md:text-7xl text-white mt-6 mb-4">
            MEDIA <span className="text-neon-pink neon-glow-pink">GALLERY</span>
          </h2>
          <div
            className="w-24 h-1 mx-auto"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.65 0.28 330), oklch(0.55 0.22 330))",
            }}
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              data-ocid="gallery.filter.tab"
              className={`font-roboto-condensed text-xs font-bold tracking-widest px-5 py-3 border-2 transition-all duration-200 ${
                activeCategory === cat.id
                  ? "border-neon-pink text-midnight-blue bg-neon-pink neon-border-pink"
                  : "border-white/20 text-white/60 hover:border-neon-pink/50 hover:text-neon-pink"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, index) => (
            <button
              type="button"
              key={item.id}
              data-ocid={`gallery.item.${index + 1}`}
              className={`relative overflow-hidden cursor-pointer group break-inside-avoid w-full text-left ${
                item.span === "wide" ? "sm:col-span-2" : ""
              }`}
              onClick={() => openLightbox(item)}
              aria-label={item.label}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ display: "block" }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-midnight-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                {item.isVideo ? (
                  <div className="w-16 h-16 rounded-full border-2 border-neon-pink flex items-center justify-center neon-border-pink">
                    <Play className="w-6 h-6 text-neon-pink ml-1" />
                  </div>
                ) : (
                  <div className="w-12 h-12 border-2 border-gold flex items-center justify-center neon-border-gold">
                    <span className="font-anton text-gold text-xl">+</span>
                  </div>
                )}
              </div>
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-midnight-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-roboto-condensed text-xs font-bold tracking-widest text-white/80 uppercase">
                  {item.label}
                </p>
                <span
                  className={`font-roboto-condensed text-xs font-bold tracking-widest uppercase ${
                    item.category === "live"
                      ? "text-gold"
                      : item.category === "bts"
                        ? "text-neon-cyan"
                        : "text-neon-pink"
                  }`}
                >
                  {item.category === "live"
                    ? "Live Still"
                    : item.category === "bts"
                      ? "Behind the Scenes"
                      : "Video"}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={imageOnlyItems.map((i) => i.src)}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev !== null
                ? (prev - 1 + imageOnlyItems.length) % imageOnlyItems.length
                : 0,
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev !== null ? (prev + 1) % imageOnlyItems.length : 0,
            )
          }
        />
      )}

      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
