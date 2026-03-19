"use client";

import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Lightbox from "@/components/Lightbox";
import { useLightbox } from "@/hooks/useLightbox";
import { restaurant } from "@/data/restaurant";

export default function Gallery() {
  const { isOpen, currentIndex, photos, open, close, next, prev } = useLightbox();

  return (
    <section id="galerie" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Galerie
            </h2>
            <div className="w-16 h-px bg-accent-warm mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {restaurant.gallery.map((img, i) => (
            <ScrollReveal key={img.src} delay={i * 0.05} width="100%">
              <button
                onClick={() => open(restaurant.gallery, i)}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer w-full"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <Lightbox
            photos={photos}
            currentIndex={currentIndex}
            onClose={close}
            onNext={next}
            onPrev={prev}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
