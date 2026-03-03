import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

interface LightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <dialog
      ref={dialogRef}
      open
      className="fixed inset-0 z-50 m-0 p-0 w-full h-full max-w-none max-h-none bg-transparent border-none outline-none flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.95)" }}
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {/* Backdrop click-to-close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
        aria-hidden="true"
      />

      {/* Close button */}
      <button
        type="button"
        className="absolute top-4 right-4 z-10 p-2 border border-white/20 text-white/70 hover:text-white hover:border-white transition-all duration-200"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <X size={24} />
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 font-roboto-condensed text-sm font-bold tracking-widest text-white/50">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Prev button */}
      {images.length > 1 && (
        <button
          type="button"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 border border-white/20 text-white/70 hover:text-gold hover:border-gold transition-all duration-200"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous image"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      {/* Image */}
      <div
        className="relative z-10 max-w-5xl max-h-[85vh] mx-16 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        aria-hidden="true"
      >
        <img
          src={images[currentIndex]}
          alt={`Stage production ${currentIndex + 1}`}
          className="max-w-full max-h-[85vh] object-contain"
          style={{ boxShadow: "0 0 60px rgba(0,0,0,0.8)" }}
        />
      </div>

      {/* Next button */}
      {images.length > 1 && (
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 border border-white/20 text-white/70 hover:text-gold hover:border-gold transition-all duration-200"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
        >
          <ChevronRight size={28} />
        </button>
      )}
    </dialog>
  );
}
