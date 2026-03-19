import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { restaurant } from "@/data/restaurant";

export default function About() {
  const { about } = restaurant;
  const paragraphs = about.story.split("\n\n");

  return (
    <section id="o-nas" className="py-20 md:py-28 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Náš příběh
            </h2>
            <div className="w-16 h-px bg-accent-warm mx-auto" />
          </div>
        </ScrollReveal>

        {/* Main about grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
          <ScrollReveal width="100%">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />
            </div>
          </ScrollReveal>

          <ScrollReveal width="100%" delay={0.2}>
            <div className="space-y-5">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-text-secondary leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Stats */}
            {about.stats && (
              <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
                {about.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-display text-3xl md:text-4xl font-bold text-accent">
                      {stat.value}
                    </div>
                    <div className="text-text-muted text-sm mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </ScrollReveal>
        </div>

        {/* Chef section */}
        {about.chef && (
          <ScrollReveal width="100%">
            <div className="bg-surface rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-3xl mx-auto">
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shrink-0">
                <Image
                  src={about.chef.image.src}
                  alt={about.chef.image.alt}
                  fill
                  className="object-cover"
                  sizes="160px"
                  unoptimized
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-display text-2xl font-bold text-text-primary mb-1">
                  {about.chef.name}
                </h3>
                <p className="text-accent-warm font-medium text-sm mb-4">
                  {about.chef.title}
                </p>
                <p className="text-text-secondary leading-relaxed">
                  {about.chef.bio}
                </p>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
