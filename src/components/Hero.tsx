"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export default function Hero() {
  return (
    <section className="relative h-[100dvh] w-full overflow-hidden">
      {/* Background image with Ken Burns */}
      <div className="absolute inset-0 animate-ken-burns">
        <Image
          src={restaurant.heroImage.src}
          alt={restaurant.heroImage.alt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
          unoptimized
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end pb-24 md:pb-32 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4">
            {restaurant.name}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/80 text-lg md:text-xl tracking-widest uppercase mb-3"
        >
          {restaurant.tagline}
        </motion.p>

        {restaurant.heroSubtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-white/60 text-sm md:text-base tracking-wider mb-8"
          >
            {restaurant.heroSubtitle}
          </motion.p>
        )}

        {/* Decorative line */}
        <motion.div
          className="h-px bg-accent-warm"
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1, delay: 1 }}
        />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap gap-4 mt-8"
        >
          <a
            href="#jidelnicek"
            className="border border-white/40 text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-white/10 transition-colors"
          >
            Zobrazit menu
          </a>
          {restaurant.reservation.enabled && (
            <a
              href={
                restaurant.reservation.method === "phone"
                  ? `tel:${restaurant.contact.phone}`
                  : restaurant.reservation.method === "email"
                  ? `mailto:${restaurant.contact.email}`
                  : restaurant.reservation.externalUrl || "#rezervace"
              }
              className="bg-accent text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-hover transition-colors"
            >
              Rezervovat stůl
            </a>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-white/40 animate-bounce" />
      </motion.div>
    </section>
  );
}
