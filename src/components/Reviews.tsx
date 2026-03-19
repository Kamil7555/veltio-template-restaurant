import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { restaurant } from "@/data/restaurant";

export default function Reviews() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Co říkají naši hosté
            </h2>
            <div className="w-16 h-px bg-accent-warm mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {restaurant.reviews.map((review, i) => (
            <ScrollReveal key={review.name} delay={i * 0.15} width="100%">
              <div className="bg-surface rounded-2xl p-8 border border-border relative h-full flex flex-col">
                <Quote className="w-8 h-8 text-accent/20 mb-4" />

                <p className="text-text-secondary leading-relaxed italic flex-1 mb-6">
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Stars */}
                {review.rating && (
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={cn(
                          "w-4 h-4",
                          starIdx < review.rating!
                            ? "text-accent-warm fill-accent-warm"
                            : "text-border"
                        )}
                      />
                    ))}
                  </div>
                )}

                <div className="border-t border-border pt-4">
                  <p className="font-display font-semibold text-text-primary">
                    {review.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    {review.source && (
                      <span className="text-text-muted text-xs">{review.source}</span>
                    )}
                    {review.source && review.date && (
                      <span className="text-text-muted text-xs">·</span>
                    )}
                    {review.date && (
                      <span className="text-text-muted text-xs">{review.date}</span>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
