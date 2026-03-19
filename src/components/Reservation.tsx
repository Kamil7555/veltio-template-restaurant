import { Phone, Mail, ExternalLink } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { restaurant } from "@/data/restaurant";

export default function Reservation() {
  if (!restaurant.reservation.enabled) return null;

  const { reservation, contact } = restaurant;

  const ctaHref =
    reservation.method === "phone"
      ? `tel:${contact.phone}`
      : reservation.method === "email"
      ? `mailto:${contact.email}`
      : reservation.externalUrl || "#";

  const ctaLabel =
    reservation.method === "phone"
      ? contact.phone
      : reservation.method === "email"
      ? contact.email
      : "Rezervovat online";

  const CtaIcon =
    reservation.method === "phone"
      ? Phone
      : reservation.method === "email"
      ? Mail
      : ExternalLink;

  return (
    <section id="rezervace" className="py-20 md:py-28 bg-accent">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal width="100%">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Rezervujte si stůl
          </h2>
          <p className="text-white/70 text-lg mb-8">
            {reservation.note ||
              "Těšíme se na vaši návštěvu. Zavolejte nám nebo napište."}
          </p>
          <a
            href={ctaHref}
            className="inline-flex items-center gap-3 bg-white text-accent font-bold text-lg px-10 py-4 rounded-full hover:bg-white/90 transition-colors shadow-lg"
          >
            <CtaIcon className="w-5 h-5" />
            {ctaLabel}
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
