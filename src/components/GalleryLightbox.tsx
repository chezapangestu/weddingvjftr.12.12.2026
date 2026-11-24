"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryLightboxProps {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function GalleryLightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex !== undefined;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#240803]/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup foto"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#F4E3C8] text-[#5A1B0E] flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 sm:left-6 z-10 w-10 h-10 rounded-full bg-[#F4E3C8]/90 text-[#5A1B0E] flex items-center justify-center shadow-lg hover:bg-[#F4E3C8] hover:scale-105 active:scale-95 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.88, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 1.5 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full paper-texture p-3 sm:p-4 shadow-2xl border-2 border-[#F4E3C8]"
          >
            <div className="washi-tape w-24 h-6 -top-3 left-1/2 -translate-x-1/2 -rotate-1 z-10 absolute" />

            <div className="overflow-hidden border border-dashed border-[#5A1B0E]/40 bg-[#5A1B0E]/5">
              <img
                src={images[activeIndex]}
                alt={`Potret ${activeIndex + 1}`}
                className="w-full max-h-[72vh] object-contain mx-auto select-none"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#5A1B0E] px-1">
              <span className="font-script italic">Potret Kenangan</span>
              <span className="font-semibold tracking-widest">
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          </motion.div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 sm:right-6 z-10 w-10 h-10 rounded-full bg-[#F4E3C8]/90 text-[#5A1B0E] flex items-center justify-center shadow-lg hover:bg-[#F4E3C8] hover:scale-105 active:scale-95 transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
