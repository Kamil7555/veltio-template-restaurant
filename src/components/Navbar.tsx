"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollNavbar } from "@/hooks/useScrollNavbar";
import { restaurant } from "@/data/restaurant";

const NAV_LINKS = [
  { label: "Jídelníček", href: "#jidelnicek" },
  { label: "O nás", href: "#o-nas" },
  { label: "Galerie", href: "#galerie" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const { isScrolled, isVisible } = useScrollNavbar();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-14 sm:top-10 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-bg/95 backdrop-blur-md shadow-sm"
            : "bg-transparent",
          isVisible ? "translate-y-0" : "-translate-y-[calc(100%+3.5rem)]"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className={cn(
              "font-display text-xl font-bold tracking-wide transition-colors",
              isScrolled ? "text-text-primary" : "text-white drop-shadow-md"
            )}
          >
            {restaurant.name}
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors hover:text-accent",
                  isScrolled ? "text-text-secondary" : "text-white/80 drop-shadow-sm"
                )}
              >
                {link.label}
              </a>
            ))}
            {restaurant.reservation.enabled && (
              <a
                href={
                  restaurant.reservation.method === "phone"
                    ? `tel:${restaurant.contact.phone}`
                    : restaurant.reservation.method === "email"
                    ? `mailto:${restaurant.contact.email}`
                    : restaurant.reservation.externalUrl || "#"
                }
                className="bg-accent text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-accent-hover transition-colors"
              >
                Rezervovat
              </a>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className={cn(
              "md:hidden p-2 transition-colors",
              isScrolled ? "text-text-primary" : "text-white"
            )}
            aria-label="Otevřít menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20">
              <span className="font-display text-xl font-bold text-text-primary">
                {restaurant.name}
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-text-primary"
                aria-label="Zavřít menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="font-display text-3xl text-text-primary hover:text-accent transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              {restaurant.reservation.enabled && (
                <motion.a
                  href={
                    restaurant.reservation.method === "phone"
                      ? `tel:${restaurant.contact.phone}`
                      : restaurant.reservation.method === "email"
                      ? `mailto:${restaurant.contact.email}`
                      : restaurant.reservation.externalUrl || "#"
                  }
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: NAV_LINKS.length * 0.1 }}
                  className="bg-accent text-white text-lg font-semibold px-8 py-3 rounded-full hover:bg-accent-hover transition-colors mt-4"
                >
                  Rezervovat stůl
                </motion.a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
