import { useEffect, useState, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Download } from "lucide-react";

interface ImageLightboxProps {
  isOpen: boolean;
  photos: string[];
  initialIndex?: number;
  onClose: () => void;
  title?: string;
}

export function ImageLightbox({
  isOpen,
  photos,
  initialIndex = 0,
  onClose,
  title,
}: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, initialIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1));
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0));
  }, [photos.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 text-white backdrop-blur-md animate-in fade-in duration-200 select-none"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="flex items-center justify-between p-4 sm:p-6 z-10 bg-gradient-to-b from-black/80 to-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-[70vw] truncate">
          <p className="text-xs uppercase tracking-wider text-white/60 font-medium">Galeri Foto Wahana</p>
          {title && <h3 className="font-display text-base sm:text-lg font-bold truncate text-white">{title}</h3>}
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur text-white/90">
            {currentIndex + 1} / {photos.length}
          </span>
          <button
            onClick={onClose}
            aria-label="Tutup foto"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 hover:scale-105 active:scale-95"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Image View Area */}
      <div
        className="relative flex flex-1 items-center justify-center p-2 sm:p-6 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navigation Arrow Left */}
        {photos.length > 1 && (
          <button
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="absolute left-2 sm:left-6 z-20 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-black/50 text-white shadow-xl backdrop-blur-md transition hover:bg-black/80 hover:scale-110 active:scale-95 border border-white/10"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        {/* Current Image */}
        <div className="relative flex items-center justify-center max-h-[75vh] max-w-[90vw]">
          <img
            key={currentPhoto}
            src={currentPhoto}
            alt={title ? `${title} - Foto ${currentIndex + 1}` : `Foto ${currentIndex + 1}`}
            className="max-h-[75vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl transition-all duration-300 animate-in zoom-in-95"
          />
        </div>

        {/* Navigation Arrow Right */}
        {photos.length > 1 && (
          <button
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="absolute right-2 sm:right-6 z-20 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-black/50 text-white shadow-xl backdrop-blur-md transition hover:bg-black/80 hover:scale-110 active:scale-95 border border-white/10"
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      <div
        className="p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.length > 1 && (
          <div className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto py-2 px-4 max-w-3xl mx-auto scrollbar-none">
            {photos.map((photo, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative h-14 w-18 sm:h-16 sm:w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                  currentIndex === idx
                    ? "border-primary scale-105 shadow-lg shadow-primary/30 ring-2 ring-primary/40 opacity-100"
                    : "border-transparent opacity-50 hover:opacity-85 hover:scale-100"
                }`}
              >
                <img
                  src={photo}
                  alt={`Thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
        <p className="text-center text-[11px] text-white/50 mt-1">
          Gunakan tombol panah keyboard ← → untuk berpindah foto · Tekan Esc untuk keluar
        </p>
      </div>
    </div>
  );
}
