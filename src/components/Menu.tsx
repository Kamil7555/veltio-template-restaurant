"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Leaf, Wheat, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { restaurant } from "@/data/restaurant";
import type { DietaryTag } from "@/types/restaurant";

const tagConfig: Record<DietaryTag, { label: string; icon: typeof Leaf; color: string }> = {
  vegetarian: { label: "Vegetariánské", icon: Leaf, color: "text-green-600 bg-green-50" },
  vegan: { label: "Veganské", icon: Leaf, color: "text-green-700 bg-green-50" },
  "gluten-free": { label: "Bez lepku", icon: Wheat, color: "text-amber-600 bg-amber-50" },
  spicy: { label: "Pálivé", icon: Flame, color: "text-red-500 bg-red-50" },
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(0);
  const categories = restaurant.menu;

  return (
    <section id="jidelnicek" className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Jídelníček
            </h2>
            <div className="w-16 h-px bg-accent-warm mx-auto" />
          </div>
        </ScrollReveal>

        {/* Category tabs */}
        <ScrollReveal width="100%" delay={0.1}>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 justify-center">
            {categories.map((cat, i) => (
              <button
                key={cat.title}
                onClick={() => setActiveCategory(i)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  activeCategory === i
                    ? "bg-accent text-white shadow-sm"
                    : "bg-surface text-text-secondary hover:bg-surface-alt hover:text-text-primary"
                )}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Menu items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-1"
        >
          {categories[activeCategory].description && (
            <p className="text-text-secondary text-center mb-8 italic">
              {categories[activeCategory].description}
            </p>
          )}

          {categories[activeCategory].items.map((item, i) => (
            <div
              key={item.name}
              className={cn(
                "py-5 border-b border-border group",
                i === 0 && "border-t"
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg md:text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    {item.featured && (
                      <span className="flex items-center gap-1 text-accent-warm text-xs font-medium">
                        <Star className="w-3 h-3 fill-current" />
                        Doporučujeme
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {item.tags.map((tag) => {
                        const config = tagConfig[tag];
                        const Icon = config.icon;
                        return (
                          <span
                            key={tag}
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                              config.color
                            )}
                          >
                            <Icon className="w-3 h-3" />
                            {config.label}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
                <span className="font-display text-lg md:text-xl font-bold text-accent-warm whitespace-nowrap pt-0.5">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
