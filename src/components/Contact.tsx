import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { restaurant } from "@/data/restaurant";

export default function Contact() {
  const { contact } = restaurant;

  return (
    <section id="kontakt" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Kde nás najdete
            </h2>
            <div className="w-16 h-px bg-accent-warm mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact info */}
          <ScrollReveal width="100%">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-text-primary mb-1">
                    Adresa
                  </h3>
                  <p className="text-text-secondary">
                    {contact.address.street}
                    <br />
                    {contact.address.zip} {contact.address.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-text-primary mb-1">
                    Telefon
                  </h3>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-text-secondary hover:text-accent transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-text-primary mb-1">
                    E-mail
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-text-secondary hover:text-accent transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Social links */}
              {contact.socials && (
                <div className="flex gap-3 pt-4">
                  {contact.socials.instagram && (
                    <a
                      href={contact.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {contact.socials.facebook && (
                    <a
                      href={contact.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Map placeholder */}
          <ScrollReveal width="100%" delay={0.2}>
            <div className="bg-surface-alt rounded-2xl aspect-[4/3] flex flex-col items-center justify-center border border-border">
              <MapPin className="w-10 h-10 text-accent mb-4" />
              <p className="font-display font-semibold text-text-primary mb-1">
                {restaurant.name}
              </p>
              <p className="text-text-muted text-sm mb-4">
                {contact.address.street}, {contact.address.city}
              </p>
              {contact.mapUrl && (
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-sm font-medium hover:underline"
                >
                  Otevřít v Google Maps →
                </a>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
