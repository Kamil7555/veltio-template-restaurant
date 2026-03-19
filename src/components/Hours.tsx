import { Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";

export default function Hours() {
  return (
    <section className="py-20 md:py-28 bg-surface-alt">
      <div className="max-w-lg mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Otevírací doba
            </h2>
            <div className="w-16 h-px bg-accent-warm mx-auto" />
          </div>
        </ScrollReveal>

        <ScrollReveal width="100%" delay={0.1}>
          <div className="bg-surface rounded-2xl p-8 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-6 text-accent">
              <Clock className="w-5 h-5" />
              <span className="font-medium text-sm tracking-wide uppercase">Otevřeno</span>
            </div>

            <div className="space-y-3">
              {restaurant.hours.map((item) => (
                <div
                  key={item.day}
                  className={cn(
                    "flex items-center justify-between py-2 border-b border-border last:border-0",
                    item.isClosed && "opacity-50"
                  )}
                >
                  <span className="text-text-primary font-medium">{item.day}</span>
                  <span
                    className={cn(
                      "font-display text-lg",
                      item.isClosed ? "text-text-muted" : "text-text-primary"
                    )}
                  >
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
